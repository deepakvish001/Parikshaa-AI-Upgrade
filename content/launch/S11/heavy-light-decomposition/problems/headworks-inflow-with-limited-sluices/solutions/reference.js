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

// parent[v] for v = 2..n, spring and cap for v = 1..n. Each query is [1, v, x], [2, v, x] or [3, v, 0].
function sluiceOutflow(n, parent, spring, cap, queries) {
  const h = decompose(n, parent);
  let base = 1;
  while (base <= n) base *= 2;
  const plus = new Float64Array(2 * base);
  const roof = new Float64Array(2 * base).fill(1e18);
  const light = new Float64Array(n + 1);
  const arriving = new Float64Array(n + 1);
  const value = new Float64Array(n + 1);
  const bottom = new Int32Array(n + 1);
  for (let v = 1; v <= n; v++) bottom[h.top[v]] = v;
  for (let v = n; v > 0; v--) {
    const out = Math.min(cap[v], spring[v] + arriving[v]);
    arriving[h.par[v]] += out;
    if (h.top[v] === v) {
      value[v] = out;
      light[h.par[v]] += out;
    }
  }
  for (let v = 1; v <= n; v++) {
    plus[base + h.pos[v]] = spring[v] + light[v];
    roof[base + h.pos[v]] = cap[v];
  }
  const pull = (i) => {
    plus[i] = plus[2 * i] + plus[2 * i + 1];
    roof[i] = Math.min(roof[2 * i], roof[2 * i + 1] + plus[2 * i]);
  };
  for (let i = base - 1; i > 0; i--) pull(i);
  const outflow = (v) => {
    const early = [];
    let y = 0;
    let left = h.pos[v] + base;
    let right = h.pos[bottom[h.top[v]]] + base + 1;
    for (; left < right; left >>= 1, right >>= 1) {
      if (left & 1) early.push(left++);
      if (right & 1) {
        --right;
        y = Math.min(roof[right], y + plus[right]);
      }
    }
    while (early.length) {
      const i = early.pop();
      y = Math.min(roof[i], y + plus[i]);
    }
    return y;
  };
  const answers = [];
  for (let [kind, v, x] of queries) {
    if (kind === 3) {
      answers.push(outflow(v));
      continue;
    }
    if (kind === 1) spring[v] = x;
    else cap[v] = x;
    while (v > 0) {
      let i = base + h.pos[v];
      plus[i] = spring[v] + light[v];
      roof[i] = cap[v];
      for (i >>= 1; i > 0; i >>= 1) pull(i);
      const head = h.top[v];
      const now = outflow(head);
      const change = now - value[head];
      value[head] = now;
      v = h.par[head];
      if (change === 0) break;
      light[v] += change;
    }
  }
  return answers;
}

let at = 0;
const n = data[at++];
const q = data[at++];
const parent = new Int32Array(n + 1);
for (let i = 2; i <= n; i++) parent[i] = data[at++];
const spring = new Float64Array(n + 1);
const cap = new Float64Array(n + 1);
for (let i = 1; i <= n; i++) spring[i] = data[at++];
for (let i = 1; i <= n; i++) cap[i] = data[at++];
const queries = [];
for (let k = 0; k < q; k++) {
  const kind = data[at++];
  const v = data[at++];
  queries.push([kind, v, kind < 3 ? data[at++] : 0]);
}
console.log(sluiceOutflow(n, parent, spring, cap, queries).join("\n"));
