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

// parent[i] for i = 2..n, need[i] for i = 1..n. Each query is [1, u, v, w] or [2, u, x, 0].
function waterRunsOut(n, parent, need, queries) {
  const h = decompose(n, parent);
  const node = new Int32Array(n + 1);
  for (let v = 1; v <= n; v++) node[h.pos[v]] = v;
  const one = new Float64Array(n + 2);
  const two = new Float64Array(n + 2);
  const put = (tree, i, value) => {
    for (; i <= n; i += i & -i) tree[i] += value;
  };
  const add = (low, high, x) => {
    put(one, low, x);
    put(one, high + 1, -x);
    put(two, low, x * (low - 1));
    put(two, high + 1, -x * high);
  };
  const total = (p) => {
    let a = 0;
    let b = 0;
    for (let i = p; i > 0; i &= i - 1) {
      a += one[i];
      b += two[i];
    }
    return a * p - b;
  };
  let highest = 1;
  while (highest * 2 <= n) highest *= 2;
  const fits = (limit) => {
    let p = 0;
    let a = 0;
    let b = 0;
    for (let step = highest; step > 0; step >>= 1) {
      const nxt = p + step;
      if (nxt <= n && (a + one[nxt]) * nxt - (b + two[nxt]) <= limit) {
        p = nxt;
        a += one[nxt];
        b += two[nxt];
      }
    }
    return p;
  };
  for (let v = 1; v <= n; v++) add(h.pos[v], h.pos[v], need[v]);
  const answers = [];
  for (let [kind, u, v, w] of queries) {
    if (kind === 2) {
      add(h.pos[u], h.pos[u] + h.sz[u] - 1, v);
      continue;
    }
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
    let answer = 0;
    for (let i = 0; i < rising.length && answer === 0; i++) {
      const upto = total(rising[i][1]);
      const used = upto - total(rising[i][0] - 1);
      if (used > w) answer = node[fits(upto - w - 1) + 1];
      w -= used;
    }
    for (let i = falling.length - 1; i >= 0 && answer === 0; i--) {
      const before = total(falling[i][0] - 1);
      const used = total(falling[i][1]) - before;
      if (used > w) answer = node[fits(before + w) + 1];
      w -= used;
    }
    answers.push(answer);
  }
  return answers;
}

let at = 0;
const n = data[at++];
const q = data[at++];
const parent = new Int32Array(n + 1);
const need = new Int32Array(n + 1);
for (let i = 2; i <= n; i++) parent[i] = data[at++];
for (let i = 1; i <= n; i++) need[i] = data[at++];
const queries = [];
for (let k = 0; k < q; k++) {
  const kind = data[at++];
  const u = data[at++];
  const v = data[at++];
  queries.push([kind, u, v, kind === 1 ? data[at++] : 0]);
}
console.log(waterRunsOut(n, parent, need, queries).join("\n"));
