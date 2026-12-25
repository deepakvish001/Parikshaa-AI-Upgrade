const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function matches(have, want) {
  const sorted = Int32Array.from(want).sort();
  let found = 0;
  for (const p of have) {
    let lo = 0;
    let hi = sorted.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (sorted[mid] <= p) lo = mid + 1;
      else hi = mid;
    }
    found += lo;
  }
  return found;
}
function countPairs(n, s, u, v, w) {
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
  let ans = 0;
  const sum = new Int32Array(n + 1);
  const inward = new Int32Array(n + 1);
  const outward = new Int32Array(n + 1);
  const todo = [1];
  while (todo.length) {
    const c = centreOf(walk(todo.pop(), 0));
    gone[c] = 1;
    sum[c] = inward[c] = outward[c] = 0;
    const have = [s];
    const want = [0];
    for (const [b, first] of adj[c]) {
      if (gone[b]) continue;
      pe[b] = first;
      const arrive = [];
      const need = [];
      for (const x of walk(b, c)) {
        const p = up[x];
        const step = w[pe[x]];
        sum[x] = sum[p] + step;
        inward[x] = Math.min(0, step + inward[p]);
        outward[x] = Math.min(outward[p], sum[x]);
        if (s + inward[x] >= 0) arrive.push(s + sum[x]);
        need.push(-outward[x]);
      }
      for (const a of arrive) have.push(a);
      for (const a of need) want.push(a);
      ans -= matches(arrive, need);
      todo.push(b);
    }
    ans += matches(have, want) - 1;
  }
  return ans;
}

const n = data[0];
const s = data[1];
const cols = [[], [], []];
for (let i = 2; i < data.length; i++) cols[(i - 2) % 3].push(data[i]);
console.log(String(countPairs(n, s, cols[0], cols[1], cols[2])));
