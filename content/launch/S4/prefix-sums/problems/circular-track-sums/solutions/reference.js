const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], q = data[1];
// pre[i] = money from stalls 1..i. Every answer is at most 10^13, below 2^53, so plain numbers are exact.
const pre = new Array(n + 1).fill(0);
for (let i = 1; i <= n; i++) pre[i] = pre[i - 1] + data[1 + i];
const total = pre[n];
const out = [];
let pos = 2 + n;
for (let t = 0; t < q; t++) {
  const s = data[pos], k = data[pos + 1];
  pos += 2;
  const laps = Math.floor(k / n), rem = k % n;
  const e = s + rem - 1;
  const part = e <= n ? pre[e] - pre[s - 1] : pre[n] - pre[s - 1] + pre[e - n];
  out.push(laps * total + part);
}
process.stdout.write(out.join("\n") + "\n");
