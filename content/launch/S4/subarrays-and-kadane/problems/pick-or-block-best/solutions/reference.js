const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
// (a) Pick: every positive score, or the best single round if none is positive.
// (b) Block: Kadane, start fresh or extend. Totals stay under 2 * 10^14, exact in a JavaScript
// number (2^53).
let x = Number(data[1]);
let posSum = Math.max(x, 0);
let top = x, cur = x, best = x;
for (let i = 1; i < n; i++) {
  x = Number(data[1 + i]);
  if (x > 0) posSum += x;
  top = Math.max(top, x);
  cur = Math.max(x, cur + x); // start fresh or extend
  best = Math.max(best, cur);
}
const pick = top > 0 ? posSum : top;
process.stdout.write(pick + " " + best + "\n");
