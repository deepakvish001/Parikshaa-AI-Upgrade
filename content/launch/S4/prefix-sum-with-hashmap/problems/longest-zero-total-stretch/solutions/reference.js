const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
// first.get(p) = the first index i where the running total of days 0..i equals p.
// The empty start, before day 0, has total 0 at index -1. Totals stay under 2 * 10^14,
// inside the exact range of a JavaScript number (2^53).
const first = new Map();
first.set(0, -1);
let pre = 0;
let best = 0;
for (let i = 0; i < n; i++) {
  pre += Number(data[1 + i]);
  const at = first.get(pre);
  if (at !== undefined) {
    // Days at + 1 .. i add up to 0.
    if (i - at > best) best = i - at;
  } else {
    first.set(pre, i); // only the first index is stored
  }
}
process.stdout.write(best + "\n");
