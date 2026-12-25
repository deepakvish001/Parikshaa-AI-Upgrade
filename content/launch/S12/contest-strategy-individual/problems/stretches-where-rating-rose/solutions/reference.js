const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function lowerBound(a, size, x) {
  let lo = 0, hi = size;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (a[mid] < x) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

function risingStretches(start, floor, delta) {
  const n = delta.length, gap = start - floor;
  const pre = [0];
  for (const d of delta) pre.push(pre[pre.length - 1] + d);
  const values = [...new Set(pre)].sort((a, b) => a - b);
  const m = values.length;
  const asks = Array.from({ length: n + 1 }, () => []);
  const lowValues = [], lowAt = [];
  let total = 0, size = 0;
  for (let r = 1; r <= n; r++) {
    while (size > 0 && lowValues[size - 1] >= pre[r - 1]) size--;
    lowValues[size] = pre[r - 1];
    lowAt[size++] = r - 1;
    const k = lowerBound(lowValues, size, pre[r] - gap);
    const last = k ? lowAt[k - 1] + 1 : 0;
    total += last;
    const key = lowerBound(values, m, pre[r]);
    asks[r].push([key, 1]);
    if (last) asks[last].push([key, -1]);
  }
  const tree = new Int32Array(m + 1);
  for (let t = 1; t <= n; t++) {
    for (let i = lowerBound(values, m, pre[t - 1]) + 1; i <= m; i += i & -i) tree[i]++;
    for (const [key, sign] of asks[t])
      for (let i = key; i; i &= i - 1) total += sign * tree[i];
  }
  return total;
}

const [n, start, bottom] = data;
console.log(String(risingStretches(start, bottom, data.slice(3, 3 + n))));
