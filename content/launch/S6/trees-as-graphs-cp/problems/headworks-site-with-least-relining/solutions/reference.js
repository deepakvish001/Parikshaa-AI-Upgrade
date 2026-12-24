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

function bestSite(n, sites, u, v, len) {
  const id = u.map((_, i) => i + 1);
  const { order, par, up } = rootTree(n, 1, u, v, id);
  const cost = new Int32Array(n + 1);
  for (let k = 1; k < n; k++) {
    const x = order[k];
    const i = up[x] - 1;
    if (v[i] === par[x]) cost[1] += len[i];
  }
  for (let k = 1; k < n; k++) {
    const x = order[k];
    const i = up[x] - 1;
    cost[x] = cost[par[x]] + (u[i] === par[x] ? len[i] : -len[i]);
  }
  let site = sites[0];
  for (const s of sites) if (cost[s] < cost[site] || (cost[s] === cost[site] && s < site)) site = s;
  return [site, cost[site]];
}

const [n, k] = take(2);
const sites = take(k);
const u = [];
const v = [];
const len = [];
for (let i = 0; i < n - 1; i++) {
  const [a, b, c] = take(3);
  u.push(a);
  v.push(b);
  len.push(c);
}
console.log(bestSite(n, sites, u, v, len).join(" "));
