const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i] and cost[i] for i = 1..n (parent[1] = 0), deals: [v, u, p]. Return an array of n profits.
function bestBranches(n, parent, cost, deals) {
  const m = deals.length;
  const depth = new Int32Array(n + 1);
  for (let x = 2; x <= n; x++) depth[x] = depth[parent[x]] + 1;
  // a leftist heap: node i is deal i - 1, the deepest last station is on top
  const key = new Int32Array(m + 1);
  const worth = new Int32Array(m + 1);
  const a = new Int32Array(m + 1);
  const b = new Int32Array(m + 1);
  const rank = new Int32Array(m + 1);
  function meld(x, y) {
    if (!x) return y;
    if (!y) return x;
    if (key[x] < key[y]) [x, y] = [y, x];
    b[x] = meld(b[x], y);
    if (rank[a[x]] < rank[b[x]]) {
      const t = a[x];
      a[x] = b[x];
      b[x] = t;
    }
    rank[x] = rank[b[x]] + 1;
    return x;
  }
  const waiting = new Int32Array(n + 1);
  deals.forEach(([v, u, p], i) => {
    key[i + 1] = depth[u];
    worth[i + 1] = p;
    rank[i + 1] = 1;
    waiting[v] = meld(waiting[v], i + 1);
  });
  const best = new Array(n + 1).fill(0);
  for (let x = n; x >= 1; x--) {
    let heap = waiting[x];
    let left = cost[x];
    while (left > 0 && heap) {
      const paid = Math.min(left, worth[heap]);
      left -= paid;
      worth[heap] -= paid;
      if (worth[heap] === 0) heap = meld(a[heap], b[heap]);
    }
    while (heap && key[heap] === depth[x]) {
      best[x] += worth[heap];
      heap = meld(a[heap], b[heap]);
    }
    best[parent[x]] += best[x];
    waiting[parent[x]] = meld(waiting[parent[x]], heap);
  }
  return best.slice(1);
}

const [n, m] = data;
const parent = [0, 0, ...data.slice(2, n + 1)];
const cost = [0, ...data.slice(n + 1, 2 * n + 1)];
const deals = [];
for (let i = 0; i < m; i++) deals.push(data.slice(2 * n + 1 + 3 * i, 2 * n + 4 + 3 * i));
console.log(bestBranches(n, parent, cost, deals).join(" "));
