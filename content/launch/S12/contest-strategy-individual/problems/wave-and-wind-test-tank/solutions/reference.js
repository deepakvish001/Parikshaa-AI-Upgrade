const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function mostHacks(h, budget, wave, wind) {
  const n = wave.length;
  const boats = wave.map((a, i) => [a, wind[i]]).sort((x, y) => y[0] - x[0]);
  const order = boats.map((_, i) => i).sort((x, y) => boats[x][1] - boats[y][1]);
  const rank = new Int32Array(n);
  order.forEach((at, i) => (rank[at] = i + 1));
  const sortedWind = order.map((at) => boats[at][1]);
  let top = 1;
  while (top * 2 <= n) top *= 2;
  const tree = new Int32Array(n + 1);
  const kth = (k) => {
    let pos = 0;
    for (let step = top; step; step >>= 1)
      if (pos + step <= n && tree[pos + step] < k) {
        pos += step;
        k -= tree[pos];
      }
    return sortedWind[pos];
  };
  let lo = 0, hi = Math.min(n, Math.floor(budget / h));
  while (lo < hi) {
    const want = (lo + hi + 1) >> 1;
    tree.fill(0);
    let best = Infinity;
    for (let size = 0; size < n; size++) {
      const need = want - (n - size);
      const y = need > 0 ? kth(need) + 1 : 0;
      best = Math.min(best, boats[size][0] + 1 + y);
      for (let i = rank[size]; i <= n; i += i & -i) tree[i]++;
    }
    best = Math.min(best, kth(want) + 1);
    if (best + h * want <= budget) lo = want;
    else hi = want - 1;
  }
  return lo;
}

const [n, h, budget] = data;
const wave = [], wind = [];
for (let i = 0; i < n; i++) {
  wave.push(data[3 + 2 * i]);
  wind.push(data[4 + 2 * i]);
}
console.log(mostHacks(h, budget, wave, wind));
