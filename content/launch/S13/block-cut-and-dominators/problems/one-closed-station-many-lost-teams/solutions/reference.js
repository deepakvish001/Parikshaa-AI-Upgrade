const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let at = 0;
const next = () => data[at++];

// tracks holds [u, v], crews holds [r, stations]. Return one count for each crew.
function riskyStations(n, tracks, crews) {
  const out = Array.from({ length: n + 1 }, () => []), waiting = new Int32Array(n + 1);
  for (const [u, v] of tracks) {
    out[u].push(v);
    waiting[v]++;
  }
  const up = new Int32Array(n + 1), jump = new Int32Array(n + 1).fill(1), depth = new Int32Array(n + 1);
  // lowest common ancestor with one long jump a station
  const meet = (a, b) => {
    if (depth[a] < depth[b]) [a, b] = [b, a];
    while (depth[a] > depth[b]) a = depth[jump[a]] >= depth[b] ? jump[a] : up[a];
    while (a !== b) {
      const far = jump[a] !== jump[b];
      a = far ? jump[a] : up[a];
      b = far ? jump[b] : up[b];
    }
    return a;
  };
  // up[v]: the last station that all the routes to v pass, folded over the tracks into v
  const order = [1];
  up[1] = 1;
  for (let i = 0; i < order.length; i++) {
    const v = order[i];
    if (v !== 1) {
      const p = up[v], j = jump[p];
      jump[v] = depth[p] - depth[j] === depth[j] - depth[jump[j]] ? jump[j] : p;
      depth[v] = depth[p] + 1;
    }
    for (const x of out[v]) {
      up[x] = up[x] ? meet(up[x], v) : v;
      if (--waiting[x] === 0) order.push(x);
    }
  }
  // when[v]: the place of v in a walk over the tree
  const size = new Int32Array(n + 1).fill(1), when = new Int32Array(n + 1), free = new Int32Array(n + 1).fill(1);
  for (let i = n - 1; i > 0; i--) size[up[order[i]]] += size[order[i]];
  for (let i = 1; i < n; i++) {
    const v = order[i], p = up[v];
    when[v] = free[p];
    free[p] += size[v];
    free[v] = when[v] + 1;
  }
  return crews.map(([r, teams]) => {
    const t = teams.slice().sort((a, b) => when[a] - when[b]);
    let total = 0;
    for (let i = 0; i + r - 1 < t.length; i++) total += depth[meet(t[i], t[i + r - 1])];
    for (let i = 0; i + r < t.length; i++) total -= depth[meet(t[i], t[i + r])];
    return total;
  });
}

const n = next(), m = next(), tracks = [], crews = [];
for (let i = 0; i < m; i++) tracks.push([next(), next()]);
const g = next();
for (let i = 0; i < g; i++) {
  const k = next(), r = next();
  crews.push([r, data.slice(at, at + k)]);
  at += k;
}
console.log(riskyStations(n, tracks, crews).join("\n"));
