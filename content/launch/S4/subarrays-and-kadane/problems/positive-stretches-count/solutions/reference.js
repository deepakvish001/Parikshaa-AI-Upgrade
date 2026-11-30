const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
// Days are 1-based: pre[i] = r[1] + ... + r[i], pre[0] = 0. The sums stay under 4 * 10^12,
// inside the exact range of a JavaScript number (2^53).
const pre = new Float64Array(n + 1);
for (let i = 1; i <= n; i++) pre[i] = pre[i - 1] + Number(data[i]);
// The stretch of days lo..hi totals pre[hi] - pre[lo - 1]. Try every pair lo <= hi once.
let count = 0;
for (let lo = 1; lo <= n; lo++) {
  const base = pre[lo - 1];
  for (let hi = lo; hi <= n; hi++) {
    if (pre[hi] - base > 0) count++; // strictly positive: a total of 0 is not good
  }
}
process.stdout.write(count + "\n");
