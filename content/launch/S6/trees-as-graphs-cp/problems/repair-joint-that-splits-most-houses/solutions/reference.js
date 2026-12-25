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

function worstJoint(n, home, u, v) {
  const { order, par } = rootTree(n, 1, u, v);
  const inside = [0, ...home];
  const kept = new Array(n + 1).fill(0);
  const total = home.reduce((a, b) => a + b, 0);
  let best = 0;
  let most = -1;
  for (let i = n - 1; i >= 0; i--) {
    const x = order[i];
    const left = total - home[x - 1];
    const upper = total - inside[x];
    const lost = (left * (left - 1) - upper * (upper - 1)) / 2 - kept[x];
    if (lost > most || (lost === most && x < best)) {
      best = x;
      most = lost;
    }
    inside[par[x]] += inside[x];
    kept[par[x]] += (inside[x] * (inside[x] - 1)) / 2;
  }
  return [best, most];
}

const [n] = take(1);
const home = take(n);
const u = [];
const v = [];
for (let i = 0; i < n - 1; i++) {
  const [a, b] = take(2);
  u.push(a);
  v.push(b);
}
console.log(worstJoint(n, home, u, v).join(" "));
