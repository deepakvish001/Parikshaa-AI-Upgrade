const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], q = data[1];
// Totals stay below 2 * 10^13, far under 2^53, so plain numbers are exact here.
const pre = new Array(n + 1).fill(0);
for (let i = 1; i <= n; i++) pre[i] = pre[i - 1] + data[1 + i];
const out = [];
let pos = 2 + n;
for (let j = 0; j < q; j++) {
  const l = data[pos], r = data[pos + 1], k = data[pos + 2];
  pos += 3;
  const total = pre[r] - pre[l - 1];
  out.push(total >= k * (r - l + 1) ? "YES" : "NO");
}
process.stdout.write(out.join("\n") + "\n");
