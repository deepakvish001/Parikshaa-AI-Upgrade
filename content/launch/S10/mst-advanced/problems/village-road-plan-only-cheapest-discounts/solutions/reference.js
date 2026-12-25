const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// the first n - 1 roads are the plan. Return the smallest total lowering.
function discountTotal(n, m, u, v, w) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < n - 1; i++) {
    adj[u[i]].push([v[i], i]);
    adj[v[i]].push([u[i], i]);
  }
  const up = new Int32Array(n + 1), depth = new Int32Array(n + 1), cost = new Int32Array(n + 1);
  const order = [1];
  for (let h = 0; h < order.length; h++) {
    const x = order[h];
    for (const [y, i] of adj[x]) {
      if (y !== up[x]) {
        up[y] = x;
        depth[y] = depth[x] + 1;
        cost[y] = w[i];
        order.push(y);
      }
    }
  }
  const jump = new Int32Array(n + 1).map((_, i) => i);
  const find = (x) => {
    while (jump[x] !== x) x = jump[x] = jump[jump[x]];
    return x;
  };
  const extra = [];
  for (let i = n - 1; i < m; i++) extra.push(i);
  extra.sort((i, j) => w[i] - w[j]);
  let total = 0;
  for (const i of extra) {
    let a = find(u[i]), b = find(v[i]);
    while (a !== b) {
      if (depth[a] < depth[b]) [a, b] = [b, a];
      total += Math.max(0, cost[a] - w[i] + 1);
      jump[a] = up[a];
      a = find(a);
    }
  }
  return total;
}

const n = data[0], m = data[1];
const u = [], v = [], w = [];
for (let i = 0; i < m; i++) {
  u.push(data[2 + 3 * i]);
  v.push(data[3 + 3 * i]);
  w.push(data[4 + 3 * i]);
}
console.log(String(discountTotal(n, m, u, v, w)));
