const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function solveFee(n, c, p, w, fee, unit) {
  const total = new Float64Array(n + 1);
  const slot = new Float64Array(2 * n + 2);
  const start = new Int32Array(n + 2);
  const filled = new Int32Array(n + 1);
  for (let i = 2; i <= n; i++) start[p[i] + 1]++;
  for (let v = 1; v <= n + 1; v++) start[v] += start[v - 1];
  for (let v = n; v >= 1; v--) {
    const from = start[v], have = filled[v], limit = c[v];
    let full = total[v];
    if (have > 1) slot.subarray(from, from + have).sort();
    for (let t = 0; t < have && t < limit; t++) full += slot[from + have - 1 - t];
    const shorter = have >= limit ? full - slot[from + have - limit] : full;
    if (v === 1) return full;
    const up = p[v];
    total[up] += full;
    const gain = shorter + (unit ? 1 : w[v]) - fee - full;
    if (gain > 0) slot[start[up] + filled[up]++] = gain;
  }
  return 0;
}
// c, p, w are indexed from 1; p[i] and w[i] are for i = 2..n. Return the best gain or -1.
function bestFlow(n, k, c, p, w) {
  if (k > solveFee(n, c, p, w, 0, true)) return -1;
  let low = -(n * 10000 + 1), high = 10001;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (solveFee(n, c, p, w, mid, false) - solveFee(n, c, p, w, mid + 1, false) <= k) high = mid;
    else low = mid + 1;
  }
  return solveFee(n, c, p, w, low, false) + low * k;
}

const n = data[0], k = data[1];
const c = [0, ...data.slice(2, 2 + n)];
const p = [0, 0], w = [0, 0];
for (let i = 2; i <= n; i++) {
  p.push(data[2 + n + 2 * (i - 2)]);
  w.push(data[3 + n + 2 * (i - 2)]);
}
console.log(String(bestFlow(n, k, c, p, w)));
