const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function strongestMix(n, k, u, v, c) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (let e = 0; e < n - 1; e++) {
    adj[u[e]].push([v[e], e]);
    adj[v[e]].push([u[e], e]);
  }
  const gone = new Uint8Array(n + 1);
  const up = new Int32Array(n + 1);
  const pe = new Int32Array(n + 1);
  const size = new Int32Array(n + 1);
  function walk(root, parent) {
    up[root] = parent;
    const part = [root];
    for (let i = 0; i < part.length; i++) {
      const x = part[i];
      for (const [y, e] of adj[x])
        if (y !== up[x] && !gone[y]) {
          up[y] = x;
          pe[y] = e;
          part.push(y);
        }
    }
    return part;
  }
  function centreOf(part) {
    for (const x of part) size[x] = 1;
    for (let i = part.length - 1; i >= 0; i--) {
      const x = part[i];
      if (2 * size[x] >= part.length) return x;
      size[up[x]] += size[x];
    }
    return part[0];
  }
  let best = 0;
  const mix = new Int32Array(n + 1);
  const used = new Int32Array(n + 1);
  const zero = new Int32Array(16 * n + 32);
  const one = new Int32Array(16 * n + 32);
  const low = new Int32Array(16 * n + 32);
  let count = 1;
  const todo = [1];
  while (todo.length) {
    const centre = centreOf(walk(todo.pop(), 0));
    gone[centre] = 1;
    mix[centre] = 0;
    used[centre] = 0;
    zero.fill(0, 0, count);
    one.fill(0, 0, count);
    count = 1;
    for (let bit = 15, node = 0; bit >= 0; bit--) {
      zero[node] = count;
      node = count;
      low[count++] = 0;
    }
    for (const [b, first] of adj[centre]) {
      if (gone[b]) continue;
      pe[b] = first;
      const branch = walk(b, centre);
      for (const x of branch) {
        const value = (mix[x] = mix[up[x]] ^ c[pe[x]]);
        const room = k - (used[x] = used[up[x]] + 1);
        if (room < 0) continue;
        let node = 0;
        let got = 0;
        for (let bit = 15; bit >= 0; bit--) {
          const set = (value >> bit) & 1;
          const want = set ? zero[node] : one[node];
          if (want && low[want] <= room) {
            node = want;
            got |= 1 << bit;
          } else {
            node = set ? one[node] : zero[node];
          }
        }
        if (got > best) best = got;
      }
      for (const x of branch) {
        const value = mix[x];
        const long = used[x];
        if (long > k) continue;
        let node = 0;
        for (let bit = 15; bit >= 0; bit--) {
          const side = (value >> bit) & 1 ? one : zero;
          let child = side[node];
          if (!child) {
            child = side[node] = count;
            low[count++] = long;
          } else if (long < low[child]) {
            low[child] = long;
          }
          node = child;
        }
      }
      todo.push(b);
    }
  }
  return best;
}

const n = data[0];
const k = data[1];
const cols = [[], [], []];
for (let i = 2; i < data.length; i++) cols[(i - 2) % 3].push(data[i]);
console.log(strongestMix(n, k, cols[0], cols[1], cols[2]));
