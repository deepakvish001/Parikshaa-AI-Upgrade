const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let at = 0;
const take = (k) => data.slice(at, (at += k));

function rootTree(n, root, u, v, w) {
  const g = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < n - 1; i++) {
    const c = w ? w[i] : 1;
    g[u[i]].push([v[i], c]);
    g[v[i]].push([u[i], c]);
  }
  const order = [root];
  const par = new Array(n + 1).fill(0);
  const up = new Array(n + 1).fill(0);
  for (let h = 0; h < order.length; h++) {
    const x = order[h];
    for (const [y, c] of g[x])
      if (y !== par[x]) {
        par[y] = x;
        up[y] = c;
        order.push(y);
      }
  }
  return { order, par, up };
}

function sharedTrench(n, u, v, w, s, a, b) {
  const { order, par, up } = rootTree(n, 1, u, v, w);
  const depth = new Int32Array(n + 1);
  const dist = new Int32Array(n + 1);
  for (let i = 1; i < n; i++) {
    const x = order[i];
    depth[x] = depth[par[x]] + 1;
    dist[x] = dist[par[x]] + up[x];
  }
  const jump = [par];
  for (let k = 1; k < 15; k++) jump.push(jump[k - 1].map((p) => jump[k - 1][p]));
  const meet = (x, y) => {
    if (depth[x] < depth[y]) [x, y] = [y, x];
    const gap = depth[x] - depth[y];
    for (let k = 0; k < 15; k++) if ((gap >> k) & 1) x = jump[k][x];
    if (x === y) return x;
    for (let k = 14; k >= 0; k--)
      if (jump[k][x] !== jump[k][y]) {
        x = jump[k][x];
        y = jump[k][y];
      }
    return par[x];
  };
  const metres = (x, y) => dist[x] + dist[y] - 2 * dist[meet(x, y)];
  return s.map((from, i) => (metres(from, a[i]) + metres(from, b[i]) - metres(a[i], b[i])) / 2);
}

const [n, q] = take(2);
const u = [];
const v = [];
const w = [];
for (let i = 0; i < n - 1; i++) {
  const [x, y, c] = take(3);
  u.push(x);
  v.push(y);
  w.push(c);
}
const s = [];
const a = [];
const b = [];
for (let i = 0; i < q; i++) {
  const [x, y, z] = take(3);
  s.push(x);
  a.push(y);
  b.push(z);
}
console.log(sharedTrench(n, u, v, w, s, a, b).join("\n"));
