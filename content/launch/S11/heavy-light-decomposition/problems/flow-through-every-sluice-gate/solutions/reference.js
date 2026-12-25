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

const pass = (g, x) => Math.min(g[2], Math.max(g[1], x + g[0]));
const join = (first, then) => [first[0] + then[0], pass(then, first[1]), pass(then, first[2])];

// gates[i] = [add, low, high] for i = 1..n. Each query is [1, u, add, low, high] or [2, u, v, x].
function throughGates(n, parent, gates, queries) {
  const h = decompose(n, parent);
  let base = 1;
  while (base <= n) base *= 2;
  const open = [0, -1e18, 1e18];
  const ahead = new Array(2 * base).fill(open);
  const back = new Array(2 * base).fill(open);
  for (let v = 1; v <= n; v++) ahead[base + h.pos[v]] = back[base + h.pos[v]] = gates[v];
  const settle = (i) => {
    ahead[i] = join(ahead[2 * i], ahead[2 * i + 1]);
    back[i] = join(back[2 * i + 1], back[2 * i]);
  };
  for (let i = base - 1; i > 0; i--) settle(i);
  const cover = (left, right) => {
    const early = [];
    const late = [];
    for (left += base, right += base + 1; left < right; left >>= 1, right >>= 1) {
      if (left & 1) early.push(left++);
      if (right & 1) late.push(--right);
    }
    return early.concat(late.reverse());
  };
  const answers = [];
  for (const query of queries) {
    let u = query[1];
    if (query[0] === 1) {
      let i = base + h.pos[u];
      ahead[i] = back[i] = query.slice(2);
      for (i >>= 1; i > 0; i >>= 1) settle(i);
      continue;
    }
    let v = query[2];
    let x = query[3];
    const rising = [];
    const falling = [];
    while (h.top[u] !== h.top[v]) {
      if (h.dep[h.top[u]] >= h.dep[h.top[v]]) {
        rising.push([h.pos[h.top[u]], h.pos[u]]);
        u = h.par[h.top[u]];
      } else {
        falling.push([h.pos[h.top[v]], h.pos[v]]);
        v = h.par[h.top[v]];
      }
    }
    if (h.dep[u] >= h.dep[v]) rising.push([h.pos[v], h.pos[u]]);
    else falling.push([h.pos[u], h.pos[v]]);
    falling.reverse();
    for (const [low, high] of rising) {
      const nodes = cover(low, high);
      for (let i = nodes.length - 1; i >= 0; i--) x = pass(back[nodes[i]], x);
    }
    for (const [low, high] of falling) for (const i of cover(low, high)) x = pass(ahead[i], x);
    answers.push(x);
  }
  return answers;
}

let at = 0;
const n = data[at++];
const q = data[at++];
const parent = new Int32Array(n + 1);
for (let i = 2; i <= n; i++) parent[i] = data[at++];
const gates = [null];
for (let i = 1; i <= n; i++, at += 3) gates.push(data.slice(at, at + 3));
const queries = [];
for (let k = 0; k < q; k++) {
  const size = data[at] === 1 ? 5 : 4;
  queries.push(data.slice(at, at + size));
  at += size;
}
console.log(throughGates(n, parent, gates, queries).join("\n"));
