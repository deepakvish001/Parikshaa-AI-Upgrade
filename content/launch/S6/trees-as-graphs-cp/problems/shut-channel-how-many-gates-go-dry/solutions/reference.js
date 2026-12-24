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

function dryGates(n, u, v, shut) {
  const { order, par } = rootTree(n, 1, u, v);
  const size = new Array(n + 1).fill(1);
  for (let i = n - 1; i > 0; i--) size[par[order[i]]] += size[order[i]];
  return shut.map((c) => (par[v[c - 1]] === u[c - 1] ? size[v[c - 1]] : size[u[c - 1]]));
}

const [n, q] = take(2);
const u = [];
const v = [];
for (let i = 0; i < n - 1; i++) {
  const [a, b] = take(2);
  u.push(a);
  v.push(b);
}
console.log(dryGates(n, u, v, take(q)).join(" "));
