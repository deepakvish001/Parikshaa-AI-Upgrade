const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
const k = Number(data[1]);
// first.get(p) = the first index i where the running total of days 0..i equals p; the empty
// start has total 0 at index -1. |totals| stay under 2 * 10^14 and |k| under 10^15, so every
// number here is exact (below 2^53).
const first = new Map();
first.set(0, -1);
let pre = 0;
let best = 0;
for (let i = 0; i < n; i++) {
  pre += Number(data[2 + i]);
  const j = first.get(pre - k);
  if (j !== undefined && i - j > best) best = i - j;
  if (!first.has(pre)) first.set(pre, i); // keep only the first index
}
process.stdout.write(best + "\n");
