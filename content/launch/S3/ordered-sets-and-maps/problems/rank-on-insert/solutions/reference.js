// JavaScript has no ordered set at all. Read everything, sort a copy, and give each value its
// place 1..n in sorted order; a Fenwick tree over the places counts the earlier values below.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const vals = new Int32Array(n);
for (let i = 0; i < n; i++) vals[i] = Number(data[1 + i]);
const sorted = Int32Array.from(vals).sort();
const tree = new Int32Array(n + 1);
function place(v) {
  let lo = 0;
  let hi = n;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (sorted[mid] < v) lo = mid + 1;
    else hi = mid;
  }
  return lo + 1;
}
const out = new Array(n);
for (let i = 0; i < n; i++) {
  const p = place(vals[i]);
  let s = 0;
  for (let j = p - 1; j > 0; j -= j & -j) s += tree[j];
  out[i] = s;
  for (let j = p; j <= n; j += j & -j) tree[j]++;
}
process.stdout.write(out.join(" ") + "\n");
