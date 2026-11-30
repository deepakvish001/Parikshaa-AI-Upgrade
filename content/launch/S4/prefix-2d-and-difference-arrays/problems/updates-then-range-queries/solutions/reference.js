const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], m = data[pos++], q = data[pos++];
// Every total stays below about 6 * 10^14, far under 2^53, so a plain Number holds it exactly.
const a = new Float64Array(n + 1);
for (let i = 1; i <= n; i++) a[i] = data[pos++];
const d = new Float64Array(n + 2);   // d[n + 1] catches an update that ends at shelf n
for (let k = 0; k < m; k++) {
  const l = data[pos++], r = data[pos++], x = data[pos++];
  d[l] += x;
  d[r + 1] -= x;
}
const pre = new Float64Array(n + 1);
let add = 0;
for (let i = 1; i <= n; i++) {
  add += d[i];
  pre[i] = pre[i - 1] + a[i] + add;
}
const out = [];
for (let k = 0; k < q; k++) {
  const l = data[pos++], r = data[pos++];
  out.push(pre[r] - pre[l - 1]);
}
process.stdout.write(out.join("\n") + "\n");
