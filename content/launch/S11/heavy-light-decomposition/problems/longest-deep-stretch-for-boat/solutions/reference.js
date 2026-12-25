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

// parent[i] and depth[i] for i = 2..n. Each query is [u, v, d].
function longestStretch(n, parent, depth, queries) {
  const h = decompose(n, parent);
  let base = 1;
  while (base <= n) base *= 2;
  const len = new Int32Array(2 * base);
  const pre = new Int32Array(2 * base);
  const suf = new Int32Array(2 * base);
  const best = new Int32Array(2 * base);
  for (let i = 2 * base - 1; i > 0; i--) len[i] = i >= base ? 1 : 2 * len[2 * i];
  const settle = (i) => {
    const a = 2 * i;
    const b = a + 1;
    pre[i] = pre[a] < len[a] ? pre[a] : len[a] + pre[b];
    suf[i] = suf[b] < len[b] ? suf[b] : len[b] + suf[a];
    best[i] = Math.max(best[a], best[b], suf[a] + pre[b]);
  };
  const canals = [];
  for (let v = 2; v <= n; v++) canals.push(v);
  canals.sort((a, b) => depth[b] - depth[a]);
  const order = queries.map((_, k) => k).sort((a, b) => queries[b][2] - queries[a][2]);
  const answers = new Array(queries.length);
  let at = 0;
  for (const k of order) {
    let [u, v, d] = queries[k];
    while (at < n - 1 && depth[canals[at]] >= d) {
      let i = base + h.pos[canals[at++]];
      pre[i] = suf[i] = best[i] = 1;
      for (i >>= 1; i > 0; i >>= 1) settle(i);
    }
    const rising = [];
    const falling = [];
    while (h.top[u] !== h.top[v]) {
      if (h.dep[h.top[u]] >= h.dep[h.top[v]]) {
        rising.push([h.pos[h.top[u]], h.pos[u], true]);
        u = h.par[h.top[u]];
      } else {
        falling.push([h.pos[h.top[v]], h.pos[v], false]);
        v = h.par[h.top[v]];
      }
    }
    if (h.dep[u] >= h.dep[v]) rising.push([h.pos[v] + 1, h.pos[u], true]);
    else falling.push([h.pos[u] + 1, h.pos[v], false]);
    falling.reverse();
    let run = 0;
    let most = 0;
    for (const [low, high, up] of rising.concat(falling)) {
      let nodes = [];
      const late = [];
      for (let left = low + base, right = high + base + 1; left < right; left >>= 1, right >>= 1) {
        if (left & 1) nodes.push(left++);
        if (right & 1) late.push(--right);
      }
      nodes = nodes.concat(late.reverse());
      if (up) nodes.reverse();
      for (const i of nodes) {
        const head = up ? suf[i] : pre[i];
        const tail = up ? pre[i] : suf[i];
        most = Math.max(most, run + head, best[i]);
        run = tail === len[i] ? run + len[i] : tail;
      }
    }
    answers[k] = most;
  }
  return answers;
}

let at = 0;
const n = data[at++];
const q = data[at++];
const parent = new Int32Array(n + 1);
const depth = new Int32Array(n + 1);
for (let i = 2; i <= n; i++) parent[i] = data[at++];
for (let i = 2; i <= n; i++) depth[i] = data[at++];
const queries = [];
for (let k = 0; k < q; k++, at += 3) queries.push(data.slice(at, at + 3));
console.log(longestStretch(n, parent, depth, queries).join("\n"));
