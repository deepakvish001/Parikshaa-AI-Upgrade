const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[0] belongs to village 1. Return the number of pairs that can convoy.
function convoyPairs(n, m, a, u, v, w) {
  const dsu = [...Array(n + 1).keys()], head = dsu.slice(), tail = dsu.slice();
  const size = new Array(n + 1).fill(1), nxt = new Array(n + 1).fill(0);
  const find = (x) => {
    while (dsu[x] !== x) x = dsu[x] = dsu[dsu[x]];
    return x;
  };
  const merges = [];
  for (const i of [...Array(m).keys()].sort((i, j) => w[i] - w[j])) {
    let p = find(u[i]), r = find(v[i]);
    if (p === r) continue;
    if (size[p] < size[r]) [p, r] = [r, p];
    merges.push([head[p], size[p], head[r], size[r], w[i]]);
    nxt[tail[p]] = head[r];
    tail[p] = tail[r];
    size[p] += size[r];
    dsu[r] = p;
  }
  const order = [], pos = new Int32Array(n + 1);
  for (let r = 1; r <= n; r++) {
    if (find(r) !== r) continue;
    for (let t = head[r]; t; t = nxt[t]) {
      order.push(t);
      pos[t] = order.length;
    }
  }
  let total = 0;
  const asks = [];
  for (const [bigHead, big, smallHead, small, weight] of merges) {
    const lo = pos[bigHead], start = pos[smallHead] - 1;
    for (let k = start; k < start + small; k++) {
      const need = weight - a[order[k] - 1];
      if (need <= 0) total += big;
      else asks.push([need, lo, lo + big - 1]);
    }
  }
  asks.sort((p, q) => q[0] - p[0]);
  const strong = [...Array(n).keys()].sort((i, j) => a[j] - a[i]);
  const tree = new Int32Array(n + 1);
  let k = 0;
  for (const [need, lo, hi] of asks) {
    while (k < n && a[strong[k]] >= need) for (let i = pos[strong[k++] + 1]; i <= n; i += i & -i) tree[i]++;
    for (let i = hi; i > 0; i &= i - 1) total += tree[i];
    for (let i = lo - 1; i > 0; i &= i - 1) total -= tree[i];
  }
  return total;
}

const [n, m] = data;
const a = data.slice(2, 2 + n);
const u = [], v = [], w = [];
for (let i = 0, at = 2 + n; i < m; i++, at += 3) {
  u.push(data[at]);
  v.push(data[at + 1]);
  w.push(data[at + 2]);
}
console.log(String(convoyPairs(n, m, a, u, v, w)));
