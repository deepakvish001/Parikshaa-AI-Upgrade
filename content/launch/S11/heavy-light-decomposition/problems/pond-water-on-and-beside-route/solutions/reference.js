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

// parent[i] for i = 2..n, water[i] for i = 1..n. Each query is [1, w, x] or [2, u, v].
function waterNearRoute(n, parent, water, queries) {
  const h = decompose(n, parent);
  const fen = new Float64Array(n + 1);
  const value = new Float64Array(n + 1);
  const put = (i, d) => {
    for (; i <= n; i += i & -i) fen[i] += d;
  };
  const total = (i) => {
    let s = 0;
    for (; i > 0; i &= i - 1) s += fen[i];
    return s;
  };
  const change = (w, x) => {
    const d = x - value[w];
    value[w] = x;
    put(h.pos[w], d);
    if (w > 1 && h.top[w] === w) put(h.pos[h.par[w]], d);
  };
  for (let v = 1; v <= n; v++) change(v, water[v]);
  const answers = [];
  for (let [kind, u, v] of queries) {
    if (kind === 1) {
      change(u, v);
      continue;
    }
    let answer = 0;
    while (h.top[u] !== h.top[v]) {
      if (h.dep[h.top[u]] < h.dep[h.top[v]]) [u, v] = [v, u];
      const head = h.top[u];
      answer += total(h.pos[u]) - total(h.pos[head] - 1);
      answer += value[h.heavy[u]];
      answer -= value[head];
      u = h.par[head];
    }
    if (h.dep[u] > h.dep[v]) [u, v] = [v, u];
    answer += total(h.pos[v]) - total(h.pos[u] - 1);
    answer += value[h.heavy[v]];
    answer += value[h.par[u]];
    answers.push(answer);
  }
  return answers;
}

let at = 0;
const n = data[at++];
const q = data[at++];
const parent = new Int32Array(n + 1);
const water = new Int32Array(n + 1);
for (let i = 2; i <= n; i++) parent[i] = data[at++];
for (let i = 1; i <= n; i++) water[i] = data[at++];
const queries = [];
for (let k = 0; k < q; k++, at += 3) queries.push(data.slice(at, at + 3));
console.log(waterNearRoute(n, parent, water, queries).join("\n"));
