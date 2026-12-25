const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function longestRun(n, k, u, v, len, old) {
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
  const used = new Int32Array(n + 1);
  const far = new Int32Array(n + 1);
  const todo = [1];
  while (todo.length) {
    const whole = walk(todo.pop(), 0);
    const c = centreOf(whole);
    gone[c] = 1;
    const cap = Math.min(k, whole.length) + 1;
    const tree = new Int32Array(cap + 1).fill(-1);
    for (let i = 1; i <= cap; i += i & -i) tree[i] = 0;
    used[c] = 0;
    far[c] = 0;
    for (const [b, first] of adj[c]) {
      if (gone[b]) continue;
      pe[b] = first;
      const branch = walk(b, c);
      for (const x of branch) {
        used[x] = used[up[x]] + old[pe[x]];
        far[x] = far[up[x]] + len[pe[x]];
        let other = -1;
        for (let i = Math.min(k - used[x] + 1, cap); i > 0; i -= i & -i) other = Math.max(other, tree[i]);
        if (other >= 0 && far[x] + other > best) best = far[x] + other;
      }
      for (const x of branch)
        if (used[x] <= k)
          for (let i = used[x] + 1; i <= cap; i += i & -i) tree[i] = Math.max(tree[i], far[x]);
      todo.push(b);
    }
  }
  return best;
}

const n = data[0];
const k = data[1];
const cols = [[], [], [], []];
for (let i = 2; i < data.length; i++) cols[(i - 2) % 4].push(data[i]);
console.log(longestRun(n, k, cols[0], cols[1], cols[2], cols[3]));
