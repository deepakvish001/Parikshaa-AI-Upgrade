const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// total, lowest, highest, largest fall
function joined(f, g) {
  return [
    f[0] + g[0],
    Math.min(f[1], f[0] + g[1]),
    Math.max(f[2], f[0] + g[2]),
    Math.max(f[3], g[3], f[2] - f[0] - g[1]),
  ];
}
// a[1..n]; an op is [1, x, v] or [2, u, v, c, s]. Return one number for each type 2.
function flyProbes(n, a, links, ops) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of links) {
    near[u].push(v);
    near[v].push(u);
  }
  const parent = new Int32Array(n + 1);
  const depth = new Int32Array(n + 1);
  const order = [1];
  for (let h = 0; h < order.length; h++) {
    const x = order[h];
    for (const y of near[x])
      if (y !== parent[x]) {
        parent[y] = x;
        depth[y] = depth[x] + 1;
        order.push(y);
      }
  }
  const below = new Int32Array(n + 1).fill(1);
  const heavy = new Int32Array(n + 1);
  const top = new Int32Array(n + 1);
  const place = new Int32Array(n + 1);
  const who = [];
  for (let i = n - 1; i > 0; i--) {
    const x = order[i];
    const p = parent[x];
    below[p] += below[x];
    if (!heavy[p] || below[x] > below[heavy[p]]) heavy[p] = x;
  }
  for (const x of order)
    if (x === 1 || heavy[parent[x]] !== x)
      for (let y = x; y; y = heavy[y]) {
        top[y] = x;
        place[y] = who.length;
        who.push(y);
      }
  let size = 1;
  while (size < n) size *= 2;
  const down = Array.from({ length: 2 * size }, () => [0, 0, 0, 0]);
  const up = down.slice();
  const pull = (i) => {
    down[i] = joined(down[2 * i], down[2 * i + 1]);
    up[i] = joined(up[2 * i + 1], up[2 * i]);
  };
  for (let i = 0; i < n; i++) {
    const w = a[who[i]];
    down[size + i] = up[size + i] = [w, w, w, 0];
  }
  for (let i = size - 1; i > 0; i--) pull(i);
  const answers = [];
  for (const op of ops) {
    if (op[0] === 1) {
      let i = size + place[op[1]];
      const w = op[2];
      down[i] = up[i] = [w, w, w, 0];
      for (i >>= 1; i; i >>= 1) pull(i);
      continue;
    }
    let [, u, v, c, charge] = op;
    const route = [];
    const falling = [];
    while (top[u] !== top[v]) {
      if (depth[top[u]] >= depth[top[v]]) {
        route.push([place[top[u]], place[u], true]);
        u = parent[top[u]];
      } else {
        falling.push([place[top[v]], place[v], false]);
        v = parent[top[v]];
      }
    }
    if (place[u] >= place[v]) route.push([place[v], place[u], true]);
    else falling.push([place[u], place[v], false]);
    route.push(...falling.reverse());
    let dead = false;
    for (const [from, until, backwards] of route) {
      const nodes = [];
      const right = [];
      for (let lo = from + size, hi = until + size + 1; lo < hi; lo >>= 1, hi >>= 1) {
        if (lo & 1) nodes.push(lo++);
        if (hi & 1) right.push(--hi);
      }
      while (right.length) nodes.push(right.pop());
      if (backwards) nodes.reverse();
      const table = backwards ? up : down;
      for (let node of nodes) {
        const [total, low, high, fall] = table[node];
        if (charge + low >= 0 && fall <= c) {
          charge = Math.min(charge + total, c + total - high);
          continue;
        }
        while (node < size) {
          const first = backwards ? 2 * node + 1 : 2 * node;
          const part = table[first];
          if (charge + part[1] >= 0 && part[3] <= c) {
            charge = Math.min(charge + part[0], c + part[0] - part[2]);
            node = first ^ 1;
          } else {
            node = first;
          }
        }
        charge = -who[node - size];
        dead = true;
        break;
      }
      if (dead) break;
    }
    answers.push(charge);
  }
  return answers;
}

let at = 0;
const n = data[at++];
const count = data[at++];
const a = [0];
for (let i = 0; i < n; i++) a.push(data[at++]);
const links = [];
for (let i = 0; i < n - 1; i++) links.push([data[at++], data[at++]]);
const ops = [];
for (let i = 0; i < count; i++) {
  const length = data[at] === 1 ? 3 : 5;
  ops.push(data.slice(at, at + length));
  at += length;
}
console.log(flyProbes(n, a, links, ops).join("\n"));
