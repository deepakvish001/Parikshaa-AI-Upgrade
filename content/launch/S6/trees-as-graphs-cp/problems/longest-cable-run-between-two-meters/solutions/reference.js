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

function longestRun(n, meters, u, v, w) {
  let start = meters[0];
  let best = 0;
  for (let pass = 0; pass < 2; pass++) {
    const { order, par, up } = rootTree(n, start, u, v, w);
    const dist = new Int32Array(n + 1);
    for (let i = 1; i < n; i++) dist[order[i]] = dist[par[order[i]]] + up[order[i]];
    for (const m of meters)
      if (dist[m] > best) {
        best = dist[m];
        start = m;
      }
  }
  return best;
}

const [n, k] = take(2);
const meters = take(k);
const u = [];
const v = [];
const w = [];
for (let i = 0; i < n - 1; i++) {
  const [a, b, c] = take(3);
  u.push(a);
  v.push(b);
  w.push(c);
}
console.log(longestRun(n, meters, u, v, w));
