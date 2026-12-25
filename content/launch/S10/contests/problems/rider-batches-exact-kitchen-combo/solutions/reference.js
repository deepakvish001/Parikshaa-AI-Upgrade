const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// c holds the kitchens of the orders, from the first order. Return the profit.
function bestProfit(n, k, longest, bonus, fee, c) {
  let size = 1;
  while (size < n) size *= 2;
  const top = new Float64Array(2 * size).fill(-Infinity);
  const add = new Float64Array(2 * size);
  const climb = (p) => {
    for (p >>= 1; p > 0; p >>= 1) top[p] = Math.max(top[2 * p], top[2 * p + 1]) + add[p];
  };
  const rangeAdd = (left, right, v) => {
    let l = left + size, r = right + size;
    const first = l, last = r - 1;
    for (; l < r; l >>= 1, r >>= 1) {
      if (l & 1) { top[l] += v; add[l] += v; l++; }
      if (r & 1) { --r; top[r] += v; add[r] += v; }
    }
    climb(first);
    climb(last);
  };
  const rangeMax = (left, right) => {
    let l = left + size, r = right - 1 + size;
    let a = top[l], b = top[r];
    while (l >> 1 !== r >> 1) {
      if (!(l & 1)) a = Math.max(a, top[l + 1]);
      if (r & 1) b = Math.max(b, top[r - 1]);
      l >>= 1;
      r >>= 1;
      a += add[l];
      b += add[r];
    }
    let res = Math.max(a, b);
    for (l >>= 1; l > 0; l >>= 1) res += add[l];
    return res;
  };
  const seen = new Map();
  const best = new Float64Array(n + 1);
  for (let i = 1; i <= n; i++) {
    top[size + i - 1] = best[i - 1];
    climb(size + i - 1);
    let where = seen.get(c[i - 1]);
    if (!where) seen.set(c[i - 1], (where = []));
    where.push(i);
    const m = where.length;
    if (m >= k) rangeAdd(m > k ? where[m - k - 1] : 0, where[m - k], bonus);
    if (m > k) rangeAdd(m > k + 1 ? where[m - k - 2] : 0, where[m - k - 1], -bonus);
    best[i] = rangeMax(Math.max(0, i - longest), i) - fee;
  }
  return best[n];
}

const [n, k, longest, bonus, fee] = data;
console.log(String(bestProfit(n, k, longest, bonus, fee, data.slice(5, 5 + n))));
