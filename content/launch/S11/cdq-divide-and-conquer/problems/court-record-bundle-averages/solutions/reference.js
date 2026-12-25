const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countBundles(x, y, K, P, Q) {
  const n = x.length;
  const a = new Int32Array(n + 1), b = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) {
    a[i + 1] = a[i] + x[i] - P;
    b[i + 1] = b[i] + y[i] - Q;
  }
  const vals = [...new Set(b)].sort((p, q) => p - q);
  const rank = new Map(vals.map((v, i) => [v, i + 1]));
  const top = vals.length, m = 2 * (n - K + 1);
  const key = new Int32Array(m), spot = new Int32Array(m), tree = new Int32Array(top + 1);
  const order = new Int32Array(m), merged = new Int32Array(m), used = new Int32Array(m);
  for (let r = K; r <= n; r++) {
    const at = 2 * (r - K);
    key[at] = 2 * a[r - K];
    spot[at] = rank.get(b[r - K]);
    key[at + 1] = 2 * a[r] + 1;
    spot[at + 1] = rank.get(b[r]);
  }
  for (let i = 0; i < m; i++) order[i] = i;
  let total = 0;
  for (let width = 1; width < m; width *= 2) {
    for (let lo = 0; lo + width < m; lo += 2 * width) {
      const mid = lo + width, hi = Math.min(lo + 2 * width, m);
      let i = lo, out = lo, usedCount = 0;
      for (let q = mid; q < hi; q++) {
        const j = order[q];
        while (i < mid && key[order[i]] < key[j]) {
          const t = order[i++];
          merged[out++] = t;
          if (key[t] & 1) continue;
          used[usedCount++] = spot[t];
          for (let k = spot[t]; k <= top; k += k & -k) tree[k]++;
        }
        merged[out++] = j;
        if (!(key[j] & 1)) continue;
        let s = 0;
        for (let k = spot[j]; k > 0; k &= k - 1) s += tree[k];
        total += s;
      }
      for (let c = 0; c < usedCount; c++)
        for (let k = used[c]; k <= top && tree[k]; k += k & -k) tree[k] = 0;
      while (i < mid) merged[out++] = order[i++];
      for (let t = lo; t < hi; t++) order[t] = merged[t];
    }
  }
  return total;
}

const [n, K, P, Q] = data;
const x = [], y = [];
for (let i = 0; i < n; i++) {
  x.push(data[4 + 2 * i]);
  y.push(data[5 + 2 * i]);
}
console.log(String(countBundles(x, y, K, P, Q)));
