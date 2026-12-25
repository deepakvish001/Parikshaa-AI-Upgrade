const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function choicesOf(from, to, f, r) {
  const bySize = [[[0, 0]]];
  for (let i = from; i < to; i++) {
    bySize.push([]);
    for (let c = bySize.length - 1; c >= 0; c--) {
      const list = bySize[c];
      for (const p of list) p[1] += r[i];
      if (c > 0) for (const p of bySize[c - 1]) list.push([p[0] + f[i], p[1]]);
    }
  }
  return bySize;
}
// f[i], r[i] for members 0..n-1. Return the largest possible smaller strength with exactly k in finance.
function weakerCommittee(n, k, f, r) {
  const half = n >> 1;
  const first = choicesOf(0, half, f, r), second = choicesOf(half, n, f, r);
  let best = 0;
  for (let c = 0; c < first.length; c++) {
    const need = k - c;
    if (need < 0 || need >= second.length) continue;
    const g = second[need].slice().sort((p, q) => p[0] - p[1] - (q[0] - q[1]));
    const m = g.length, prefix = new Array(m + 1).fill(-1), suffix = new Array(m + 1).fill(-1);
    for (let j = 0; j < m; j++) prefix[j + 1] = Math.max(prefix[j], g[j][0]);
    for (let j = m - 1; j >= 0; j--) suffix[j] = Math.max(suffix[j + 1], g[j][1]);
    for (const p of first[c]) {
      const t = p[1] - p[0];
      let lo = 0, hi = m;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (g[mid][0] - g[mid][1] <= t) lo = mid + 1;
        else hi = mid;
      }
      if (lo > 0) best = Math.max(best, p[0] + prefix[lo]);
      if (lo < m) best = Math.max(best, p[1] + suffix[lo]);
    }
  }
  return best;
}

const n = data[0], k = data[1];
const f = [], r = [];
for (let i = 0; i < n; i++) {
  f.push(data[2 + 2 * i]);
  r.push(data[3 + 2 * i]);
}
console.log(String(weakerCommittee(n, k, f, r)));
