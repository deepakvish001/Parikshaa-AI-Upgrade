const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
// Totals reach about 2 * 10^14 in size, below 2^53, so plain Numbers stay exact.
// hi/lo = best/worst block ending at shop i; bestHi/bestLo = best/worst straight block so far
let x = Number(data[1]);
let total = x, hi = x, lo = x, bestHi = x, bestLo = x;
for (let i = 1; i < n; i++) {
  x = Number(data[1 + i]);
  hi = Math.max(x, hi + x);
  lo = Math.min(x, lo + x);
  if (hi > bestHi) bestHi = hi;
  if (lo < bestLo) bestLo = lo;
  total += x;
}
const ans = bestHi < 0 ? bestHi : Math.max(bestHi, total - bestLo);
process.stdout.write(String(ans) + "\n");
