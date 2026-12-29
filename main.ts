// Last-line deduper: keep each distinct line once, at its
// last occurrence, in the order those last occurrences fall.
// Method: scan the lines backwards, keep a line the first
// time the backward scan meets it (that meeting is its last
// occurrence), then reverse the kept list. One pass, no sort.
//
// Byte-exactness: the file is decoded as latin1, which maps
// every byte to one character and back, so lines that differ
// in any byte stay different and the output bytes match the
// input bytes exactly, BOM included. Lines end at LF only,
// which split("\n") honours; no other separator is special.

import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

const inputName = readdirSync("/input").filter((name) => name.endsWith(".in")).sort()[0];
const text = readFileSync("/input/" + inputName, "latin1");

// The file ends with a single trailing newline, so the final
// split piece is empty and is not a line.
const lines = text.split("\n");
lines.pop();

const seen = new Set<string>();
const kept: string[] = [];
for (let i = lines.length - 1; i >= 0; i--) {
  const line = lines[i];
  if (!seen.has(line)) {
    seen.add(line);
    kept.push(line);
  }
}
kept.reverse();

mkdirSync("/output", { recursive: true });
const outputName = inputName.slice(0, -3) + ".out";
writeFileSync("/output/" + outputName, kept.join("\n") + "\n", "latin1");

// Revision: backward scan confirmed against the cherry
// example -- single-occurrence lines are kept, in order.
// Second look: latin1 round-trip keeps BOM bytes intact.
