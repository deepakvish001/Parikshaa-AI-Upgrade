const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1];
// Totals reach about 2 * 10^14 in size, below 2^53, so plain Numbers stay exact.
// pre[i] = total of days 1..i; a stretch j+1..i has at least k days when j <= i - k
const pre = new Float64Array(n + 1);
for (let i = 1; i <= n; i++) pre[i] = pre[i - 1] + data[1 + i];
let low = pre[0], best = -Infinity;
for (let i = k; i <= n; i++) {
  if (pre[i - k] < low) low = pre[i - k];
  if (pre[i] - low > best) best = pre[i] - low;
}
process.stdout.write(String(best) + "\n");
