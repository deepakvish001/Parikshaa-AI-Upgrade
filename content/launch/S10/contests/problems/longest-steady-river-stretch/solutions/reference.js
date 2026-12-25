const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// h[0..n-1] are the readings; question k covers days l[k]..r[k], counted from 1. Return q lengths.
function steadyStretch(n, d, h, q, l, r) {
  const far = new Int32Array(n), high = new Int32Array(n), low = new Int32Array(n);
  let hh = 0, ht = 0, lh = 0, lt = 0, end = 0;
  for (let i = 0; i < n; i++) {
    while (end < n) {
      const v = h[end];
      const top = hh < ht ? Math.max(h[high[hh]], v) : v;
      const bottom = lh < lt ? Math.min(h[low[lh]], v) : v;
      if (top - bottom > d) break;
      while (hh < ht && h[high[ht - 1]] <= v) ht--;
      high[ht++] = end;
      while (lh < lt && h[low[lt - 1]] >= v) lt--;
      low[lt++] = end;
      end++;
    }
    far[i] = end - 1;
    if (high[hh] === i) hh++;
    if (low[lh] === i) lh++;
  }
  const table = [Int32Array.from({ length: n }, (_, i) => far[i] - i + 1)];
  for (let w = 1; 2 * w <= n; w *= 2) {
    const prev = table[table.length - 1];
    table.push(Int32Array.from({ length: n - 2 * w + 1 }, (_, i) => Math.max(prev[i], prev[i + w])));
  }
  const answer = new Array(q);
  for (let k = 0; k < q; k++) {
    const a = l[k] - 1, b = r[k] - 1;
    let lo = a, hi = b;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (far[mid] >= b) hi = mid;
      else lo = mid + 1;
    }
    let best = b - lo + 1;
    if (lo > a) {
      const j = 31 - Math.clz32(lo - a);
      best = Math.max(best, table[j][a], table[j][lo - (1 << j)]);
    }
    answer[k] = best;
  }
  return answer;
}

const n = data[0], q = data[1], d = data[2];
const h = data.slice(3, 3 + n);
const l = [], r = [];
for (let i = 0; i < q; i++) {
  l.push(data[3 + n + 2 * i]);
  r.push(data[4 + n + 2 * i]);
}
console.log(steadyStretch(n, d, h, q, l, r).join("\n"));
