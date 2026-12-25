const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[0..n-1] are the waterholes in day order. Return the smallest total distance.
function leastDriving(n, d, s, t, a) {
  const run = new Array(n).fill(0), swapAt = new Array(n).fill(Infinity);
  for (let i = 1; i < n; i++) run[i] = run[i - 1] + Math.abs(a[i] - a[i - 1]);
  const order = Array.from({ length: n }, (_, i) => i).sort((i, j) => a[i] - a[j] || i - j);
  const keys = order.map((j) => a[j]), place = new Int32Array(n);
  order.forEach((j, k) => (place[j] = k));
  let size = 1;
  while (size < n) size *= 2;
  const under = new Array(2 * size).fill(Infinity), over = new Array(2 * size).fill(Infinity);
  const put = (tree, at, value) => {
    let node = size + at;
    tree[node] = value;
    for (node >>= 1; node > 0; node >>= 1) tree[node] = Math.min(tree[2 * node], tree[2 * node + 1]);
  };
  const lowest = (tree, left, right) => {
    let best = Infinity;
    for (left += size, right += size; left < right; left >>= 1, right >>= 1) {
      if (left & 1) best = Math.min(best, tree[left++]);
      if (right & 1) best = Math.min(best, tree[--right]);
    }
    return best;
  };
  for (let i = 0; i + 1 < n; i++) {
    const old = i - d - 1;
    if (old >= 0) {
      put(under, place[old], Infinity);
      put(over, place[old], Infinity);
    }
    const x = a[i + 1];
    let cut = 0, hi = n;
    while (cut < hi) {
      const mid = (cut + hi) >> 1;
      if (keys[mid] <= x) cut = mid + 1;
      else hi = mid;
    }
    let best = Math.min(lowest(under, 0, cut) + x, lowest(over, cut, n) - x) + run[i];
    if (i < d) {
      const first = Math.min(Math.abs(a[0] - s) + Math.abs(x - t), Math.abs(a[0] - t) + Math.abs(x - s)) + run[i];
      best = Math.min(best, first);
    }
    swapAt[i] = best;
    const base = best - run[i + 1];
    put(under, place[i], base - a[i]);
    put(over, place[i], base + a[i]);
  }
  let total = Infinity;
  if (n <= d) total = Math.min(Math.abs(a[0] - s), Math.abs(a[0] - t)) + run[n - 1];
  for (let j = Math.max(0, n - 1 - d); j + 1 < n; j++) total = Math.min(total, swapAt[j] + run[n - 1] - run[j + 1]);
  return total;
}

const [n, d, s, t] = data;
console.log(String(leastDriving(n, d, s, t, data.slice(4))));
