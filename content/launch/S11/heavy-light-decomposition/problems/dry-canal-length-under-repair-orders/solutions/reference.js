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

// parent[i] and length[i] for i = 2..n. Each event is [1, a, b] or [2, t, 0].
function closedLength(n, parent, length, events) {
  const h = decompose(n, parent);
  let base = 1;
  while (base <= n) base *= 2;
  const full = new Float64Array(2 * base);
  const value = new Float64Array(2 * base);
  const cover = new Int32Array(2 * base);
  for (let v = 2; v <= n; v++) full[base + h.pos[v]] = length[v];
  for (let i = base - 1; i > 0; i--) full[i] = full[2 * i] + full[2 * i + 1];
  const settle = (i) => {
    if (cover[i] > 0) value[i] = full[i];
    else if (i < base) value[i] = value[2 * i] + value[2 * i + 1];
    else value[i] = 0;
  };
  const change = (low, high, delta) => {
    if (low > high) return;
    for (let left = low + base, right = high + base + 1; left < right; left >>= 1, right >>= 1) {
      if (left & 1) {
        cover[left] += delta;
        settle(left++);
      }
      if (right & 1) {
        cover[--right] += delta;
        settle(right);
      }
    }
    for (let i = (low + base) >> 1; i > 0; i >>= 1) settle(i);
    for (let i = (high + base) >> 1; i > 0; i >>= 1) settle(i);
  };
  const orders = [];
  return events.map(([kind, x, y]) => {
    let blocks;
    let delta = 1;
    if (kind === 1) {
      let u = x;
      let v = y;
      blocks = [];
      while (h.top[u] !== h.top[v]) {
        if (h.dep[h.top[u]] < h.dep[h.top[v]]) [u, v] = [v, u];
        blocks.push([h.pos[h.top[u]], h.pos[u]]);
        u = h.par[h.top[u]];
      }
      if (h.dep[u] > h.dep[v]) [u, v] = [v, u];
      blocks.push([h.pos[u] + 1, h.pos[v]]);
      orders.push(blocks);
    } else {
      blocks = orders[x - 1];
      delta = -1;
    }
    for (const [low, high] of blocks) change(low, high, delta);
    return value[1];
  });
}

let at = 0;
const n = data[at++];
const q = data[at++];
const parent = new Int32Array(n + 1);
const length = new Int32Array(n + 1);
for (let i = 2; i <= n; i++) parent[i] = data[at++];
for (let i = 2; i <= n; i++) length[i] = data[at++];
const events = [];
for (let k = 0; k < q; k++) {
  const kind = data[at++];
  const x = data[at++];
  events.push([kind, x, kind === 1 ? data[at++] : 0]);
}
console.log(closedLength(n, parent, length, events).join("\n"));
