const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
let lo = Infinity, hi = -Infinity;
for (let i = 1; i <= n; i++) {
  if (data[i] < lo) lo = data[i];
  if (data[i] > hi) hi = data[i];
}
if (n === 1 || lo === hi) {
  process.stdout.write("0\n");
} else {
  // n buckets: value v goes to bucket floor((v - lo) * (n - 1) / (hi - lo)).
  // (v - lo) * (n - 1) stays below 2^53, so the product is exact; the division is then floored.
  const cnt = new Int32Array(n);
  const bmin = new Float64Array(n), bmax = new Float64Array(n);
  for (let i = 1; i <= n; i++) {
    const v = data[i];
    const b = Math.floor(((v - lo) * (n - 1)) / (hi - lo));
    if (cnt[b] === 0) {
      bmin[b] = v;
      bmax[b] = v;
    } else {
      if (v < bmin[b]) bmin[b] = v;
      if (v > bmax[b]) bmax[b] = v;
    }
    cnt[b]++;
  }
  let best = 0, prev = bmax[0];
  for (let b = 1; b < n; b++) {
    if (cnt[b] === 0) continue;
    if (bmin[b] - prev > best) best = bmin[b] - prev;
    prev = bmax[b];
  }
  process.stdout.write(best + "\n");
}
