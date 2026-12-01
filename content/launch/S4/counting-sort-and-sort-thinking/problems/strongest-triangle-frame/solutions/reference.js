const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], q = data[pos++];
// Lengths are at most 10^9, so a perimeter is at most 3 * 10^9: a plain Number holds it exactly.
const a = new Float64Array(n);
for (let i = 0; i < n; i++) a[i] = data[pos++];
a.sort();   // a typed array sorts by number value, shortest first
const xs = new Float64Array(q);
for (let k = 0; k < q; k++) xs[k] = data[pos++];
const order = Array.from({ length: q }, (_, k) => k);
order.sort((u, v) => xs[u] - xs[v] || u - v);   // customers by limit, smallest first
const ans = new Array(q).fill(0);
let best = 0, j = 0;
for (const k of order) {
  const x = xs[k];
  while (j < n && a[j] <= x) {
    if (j >= 2 && a[j - 2] + a[j - 1] > a[j]) best = a[j - 2] + a[j - 1] + a[j];
    j++;
  }
  ans[k] = best;
}
process.stdout.write(ans.join("\n") + "\n");
