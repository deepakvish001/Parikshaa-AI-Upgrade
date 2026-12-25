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

// parent[i] and width[i] for i = 2..n. Each query is [1, i, w] or [2, a, b, c, d].
function sharedNarrowest(n, parent, width, queries) {
  const h = decompose(n, parent);
  const FAR = 2000000000;
  let base = 1;
  while (base <= n) base *= 2;
  const tree = new Int32Array(2 * base).fill(FAR);
  for (let v = 2; v <= n; v++) tree[base + h.pos[v]] = width[v];
  for (let i = base - 1; i > 0; i--) tree[i] = Math.min(tree[2 * i], tree[2 * i + 1]);
  const lowest = (left, right) => {
    let best = FAR;
    for (left += base, right += base + 1; left < right; left >>= 1, right >>= 1) {
      if (left & 1) best = Math.min(best, tree[left++]);
      if (right & 1) best = Math.min(best, tree[--right]);
    }
    return best;
  };
  const apart = (u, v) => h.dep[u] + h.dep[v] - 2 * h.dep[meet(h, u, v)];
  const pathMin = (u, v) => {
    let best = FAR;
    while (h.top[u] !== h.top[v]) {
      if (h.dep[h.top[u]] < h.dep[h.top[v]]) [u, v] = [v, u];
      best = Math.min(best, lowest(h.pos[h.top[u]], h.pos[u]));
      u = h.par[h.top[u]];
    }
    if (h.dep[u] > h.dep[v]) [u, v] = [v, u];
    return Math.min(best, lowest(h.pos[u] + 1, h.pos[v]));
  };
  const answers = [];
  for (const query of queries) {
    if (query[0] === 1) {
      let i = base + h.pos[query[1]];
      tree[i] = query[2];
      for (i >>= 1; i > 0; i >>= 1) tree[i] = Math.min(tree[2 * i], tree[2 * i + 1]);
      continue;
    }
    const [, a, b, c, d] = query;
    const kept = [meet(h, a, c), meet(h, a, d), meet(h, b, c), meet(h, b, d)].filter(
      (x) => apart(a, x) + apart(x, b) === apart(a, b) && apart(c, x) + apart(x, d) === apart(c, d),
    );
    let p = 0;
    let q = 0;
    if (kept.length) {
      p = kept.reduce((m, x) => (h.dep[x] > h.dep[m] ? x : m));
      q = kept.reduce((m, x) => (apart(p, x) > apart(p, m) ? x : m), p);
    }
    answers.push(p !== q ? pathMin(p, q) : -1);
  }
  return answers;
}

let at = 0;
const n = data[at++];
const q = data[at++];
const parent = new Int32Array(n + 1);
const width = new Int32Array(n + 1);
for (let i = 2; i <= n; i++) parent[i] = data[at++];
for (let i = 2; i <= n; i++) width[i] = data[at++];
const queries = [];
for (let k = 0; k < q; k++) {
  const size = data[at] === 1 ? 3 : 5;
  queries.push(data.slice(at, at + size));
  at += size;
}
console.log(sharedNarrowest(n, parent, width, queries).join("\n"));
