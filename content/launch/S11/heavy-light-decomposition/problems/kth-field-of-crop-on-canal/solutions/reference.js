const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function decompose(n, par) {
  const sz = new Int32Array(n + 1).fill(1);
  const heavy = new Int32Array(n + 1);
  const dep = new Int32Array(n + 1);
  const top = new Int32Array(n + 1).fill(1);
  const pos = new Int32Array(n + 1).fill(1);
  const room = new Int32Array(n + 1);
  sz[0] = 0;
  for (let v = n; v > 1; v--) {
    const p = par[v];
    sz[p] += sz[v];
    if (sz[v] > sz[heavy[p]]) heavy[p] = v;
  }
  room[1] = 2 + sz[heavy[1]];
  for (let v = 2; v <= n; v++) {
    const p = par[v];
    dep[v] = dep[p] + 1;
    if (heavy[p] === v) {
      pos[v] = pos[p] + 1;
      top[v] = top[p];
    } else {
      pos[v] = room[p];
      room[p] += sz[v];
      top[v] = v;
    }
    room[v] = pos[v] + 1 + sz[heavy[v]];
  }
  return { par, sz, heavy, dep, top, pos };
}

function meet(h, u, v) {
  while (h.top[u] !== h.top[v]) {
    if (h.dep[h.top[u]] < h.dep[h.top[v]]) [u, v] = [v, u];
    u = h.par[h.top[u]];
  }
  return h.dep[u] < h.dep[v] ? u : v;
}

// parent[i] for i = 2..n and crop[i] for i = 1..n. Each query is [a, b, c, k].
function kthGates(n, parent, crop, queries) {
  const h = decompose(n, parent);
  const gate = new Int32Array(n + 1);
  for (let v = 1; v <= n; v++) gate[h.pos[v]] = v;
  const spots = Array.from({ length: n + 1 }, () => []);
  for (let p = 1; p <= n; p++) spots[crop[gate[p]]].push(p);
  const bound = (list, value) => {
    let lo = 0;
    let hi = list.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (list[mid] < value) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  return queries.map(([a, b, c, k]) => {
    const rising = [];
    const falling = [];
    let u = a;
    let v = b;
    while (h.top[u] !== h.top[v]) {
      if (h.dep[h.top[u]] >= h.dep[h.top[v]]) {
        rising.push([h.pos[h.top[u]], h.pos[u], true]);
        u = h.par[h.top[u]];
      } else {
        falling.push([h.pos[h.top[v]], h.pos[v], false]);
        v = h.par[h.top[v]];
      }
    }
    if (h.dep[u] >= h.dep[v]) rising.push([h.pos[v], h.pos[u], true]);
    else falling.push([h.pos[u], h.pos[v], false]);
    falling.reverse();
    const mine = spots[c];
    let left = k;
    for (const [low, high, up] of rising.concat(falling)) {
      const lo = bound(mine, low);
      const hi = bound(mine, high + 1);
      if (left <= hi - lo) return gate[mine[up ? hi - left : lo + left - 1]];
      left -= hi - lo;
    }
    return -1;
  });
}

let at = 0;
const n = data[at++];
const q = data[at++];
const parent = new Int32Array(n + 1);
const crop = new Int32Array(n + 1);
for (let i = 2; i <= n; i++) parent[i] = data[at++];
for (let i = 1; i <= n; i++) crop[i] = data[at++];
const queries = [];
for (let i = 0; i < q; i++, at += 4) queries.push(data.slice(at, at + 4));
console.log(kthGates(n, parent, crop, queries).join("\n"));
