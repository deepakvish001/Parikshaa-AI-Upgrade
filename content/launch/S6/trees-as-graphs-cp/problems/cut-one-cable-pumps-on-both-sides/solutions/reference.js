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

function bestCut(n, load, pump, u, v) {
  const { order, par } = rootTree(n, 1, u, v);
  const heavy = [0, ...load];
  const rooms = [0, ...pump];
  for (let i = n - 1; i > 0; i--) {
    heavy[par[order[i]]] += heavy[order[i]];
    rooms[par[order[i]]] += rooms[order[i]];
  }
  let best = [-1, -1];
  for (let i = 0; i < n - 1; i++) {
    const low = par[v[i]] === u[i] ? v[i] : u[i];
    if (rooms[low] > 0 && rooms[low] < rooms[1]) {
      const d = Math.abs(heavy[1] - 2 * heavy[low]);
      if (best[0] === -1 || d < best[1]) best = [i + 1, d];
    }
  }
  return best;
}

const [n] = take(1);
const load = take(n);
const pump = take(n);
const u = [];
const v = [];
for (let i = 0; i < n - 1; i++) {
  const [a, b] = take(2);
  u.push(a);
  v.push(b);
}
const [cable, d] = bestCut(n, load, pump, u, v);
console.log(cable === -1 ? "-1" : `${cable} ${d}`);
