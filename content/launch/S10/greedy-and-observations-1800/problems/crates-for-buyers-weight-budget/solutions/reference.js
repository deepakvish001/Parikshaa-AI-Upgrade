const d = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function maxServed(w, p, need, money) {
  const n = w.length;
  const byPrice = w.map((_, i) => i).sort((x, y) => p[x] - p[y]);
  const spot = new Array(n);
  byPrice.forEach((i, r) => {
    spot[i] = r + 1;
  });
  const tree = new Int32Array(n + 1);
  const change = (at, by) => {
    for (; at <= n; at += at & -at) tree[at] += by;
  };
  const heavy = w.map((_, i) => i).sort((x, y) => w[y] - w[x]);
  const buyers = need.map((_, j) => j).sort((x, y) => need[y] - need[x]);
  let step = 1;
  while (step <= n) step *= 2;
  let added = 0;
  let served = 0;
  for (const j of buyers) {
    while (added < n && w[heavy[added]] >= need[j]) {
      change(spot[heavy[added]], 1);
      added++;
    }
    let lo = 0;
    let hi = n;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (p[byPrice[mid]] <= money[j]) lo = mid + 1;
      else hi = mid;
    }
    let count = 0;
    for (let at = lo; at; at &= at - 1) count += tree[at];
    if (count === 0) continue;
    let pos = 0;
    for (let jump = step; jump; jump >>= 1) {
      if (pos + jump <= n && tree[pos + jump] < count) {
        pos += jump;
        count -= tree[pos];
      }
    }
    change(pos + 1, -1);
    served++;
  }
  return served;
}

const [n, m] = d;
const w = [];
const p = [];
const need = [];
const money = [];
for (let i = 0; i < n; i++) {
  w.push(d[2 + 2 * i]);
  p.push(d[3 + 2 * i]);
}
for (let j = 0; j < m; j++) {
  need.push(d[2 + 2 * n + 2 * j]);
  money.push(d[3 + 2 * n + 2 * j]);
}
console.log(String(maxServed(w, p, need, money)));
