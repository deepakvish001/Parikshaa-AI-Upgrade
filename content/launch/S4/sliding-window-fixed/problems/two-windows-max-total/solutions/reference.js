const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1];
// Every total is at most 2 * 10^14, below 2^53, so a plain Number holds it exactly.
// w[s] = v[s] + ... + v[s + k - 1], built by sliding: 1 day in, 1 day out
const w = new Float64Array(n - k + 1);
let cur = 0;
for (let i = 0; i < n; i++) {
  cur += data[2 + i];
  if (i >= k) cur -= data[2 + i - k];
  if (i >= k - 1) w[i - k + 1] = cur;
}
let leftBest = 0, ans = 0;
for (let s = k; s <= n - k; s++) {
  if (w[s - k] > leftBest) leftBest = w[s - k];
  if (leftBest + w[s] > ans) ans = leftBest + w[s];
}
process.stdout.write(String(ans) + "\n");
