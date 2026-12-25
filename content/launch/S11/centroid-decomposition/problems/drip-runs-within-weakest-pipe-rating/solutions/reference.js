const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function safePairs(arms) {
  arms.sort((a, b) => b[0] - a[0]);
  const m = arms.length;
  const keys = Int32Array.from(arms, (a) => a[1]).sort();
  const tree = new Int32Array(m + 1);
  const below = (value) => {
    let lo = 0;
    let hi = m;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (keys[mid] <= value) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  let found = 0;
  for (const [low, sum] of arms) {
    for (let i = below(low - sum); i > 0; i -= i & -i) found += tree[i];
    for (let i = below(sum - 1) + 1; i <= m; i += i & -i) tree[i]++;
  }
  return found;
}
function countRuns(n, u, v, f, r) {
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
  const low = new Int32Array(n + 1);
  const todo = [1];
  while (todo.length) {
    const c = centreOf(walk(todo.pop(), 0));
    gone[c] = 1;
    sum[c] = 0;
    low[c] = 1 << 30;
    const arms = [[1 << 30, 0]];
    for (const [b, first] of adj[c]) {
      if (gone[b]) continue;
      pe[b] = first;
      const own = [];
      for (const x of walk(b, c)) {
        sum[x] = sum[up[x]] + f[pe[x]];
        low[x] = Math.min(low[up[x]], r[pe[x]]);
        if (sum[x] <= low[x]) own.push([low[x], sum[x]]);
      }
      for (const a of own) arms.push(a);
      ans -= safePairs(own);
      todo.push(b);
    }
    ans += safePairs(arms);
  }
  return ans;
}

const n = data[0];
const cols = [[], [], [], []];
for (let i = 1; i < data.length; i++) cols[(i - 1) % 4].push(data[i]);
console.log(String(countRuns(n, cols[0], cols[1], cols[2], cols[3])));
