const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// w[i] and parent[i] are for moulds numbered from 1 (parent[1] is 0). Each order is [u, v, a, b].
// Return the smallest cost of every order (as a BigInt or a string: a cost can pass 2^53).
function recastCost(w, parent, orders) {
  const n = w.length - 1;
  const values = [...new Set(w.slice(1))].sort((x, y) => x - y);
  const place = new Map(values.map((x, i) => [x, i]));
  const top = values.length - 1;
  const lft = new Int32Array(400000);
  const rgt = new Int32Array(400000);
  const num = new Int32Array(400000);
  const tot = new Float64Array(400000);
  let used = 1;
  const addOne = (old, lo, hi, at, weight) => {
    const now = used++;
    lft[now] = lft[old];
    rgt[now] = rgt[old];
    num[now] = num[old] + 1;
    tot[now] = tot[old] + weight;
    if (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (at <= mid) lft[now] = addOne(lft[old], lo, mid, at, weight);
      else rgt[now] = addOne(rgt[old], mid + 1, hi, at, weight);
    }
    return now;
  };
  const root = new Int32Array(n + 1);
  const depth = new Int32Array(n + 1);
  const up = Array.from({ length: 15 }, () => new Int32Array(n + 1));
  for (let i = 1; i <= n; i++) {
    const f = parent[i];
    up[0][i] = f;
    for (let j = 1; j < 15; j++) up[j][i] = up[j - 1][up[j - 1][i]];
    depth[i] = depth[f] + 1;
    root[i] = addOne(root[f], 0, top, place.get(w[i]), w[i]);
  }
  return orders.map(([u, v, a, b]) => {
    let x = u;
    let y = v;
    if (depth[x] < depth[y]) [x, y] = [y, x];
    const gap = depth[x] - depth[y];
    for (let j = 0; j < 15; j++) if ((gap >> j) & 1) x = up[j][x];
    if (x !== y) {
      for (let j = 14; j >= 0; j--) {
        if (up[j][x] !== up[j][y]) {
          x = up[j][x];
          y = up[j][y];
        }
      }
      x = parent[x];
    }
    let c = root[u];
    let d = root[v];
    let e = root[x];
    let f = root[parent[x]];
    const m = num[c] + num[d] - num[e] - num[f];
    const total = tot[c] + tot[d] - tot[e] - tot[f];
    let k = Math.floor((m * b + a + b - 1) / (a + b));
    let lo = 0;
    let hi = top;
    let below = 0;
    let lowSum = 0;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      const here = num[lft[c]] + num[lft[d]] - num[lft[e]] - num[lft[f]];
      if (k <= here) {
        c = lft[c];
        d = lft[d];
        e = lft[e];
        f = lft[f];
        hi = mid;
      } else {
        k -= here;
        below += here;
        lowSum += tot[lft[c]] + tot[lft[d]] - tot[lft[e]] - tot[lft[f]];
        c = rgt[c];
        d = rgt[d];
        e = rgt[e];
        f = rgt[f];
        lo = mid + 1;
      }
    }
    const best = values[lo];
    return BigInt(a) * BigInt(best * below - lowSum) + BigInt(b) * BigInt(total - lowSum - best * (m - below));
  });
}

const n = data[0];
const q = data[1];
const w = [0, ...data.slice(2, 2 + n)];
const parent = [0, 0, ...data.slice(2 + n, 1 + 2 * n)];
const orders = [];
for (let j = 0, at = 1 + 2 * n; j < q; j++, at += 4) orders.push(data.slice(at, at + 4));
console.log(recastCost(w, parent, orders).join("\n"));
