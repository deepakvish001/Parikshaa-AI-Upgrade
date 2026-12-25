const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function upTo(sorted, value) {
  let lo = 0;
  let hi = sorted.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (sorted[mid] <= value) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}
function pipeLoads(n, k, u, v, len) {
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
  const load = new Array(n - 1).fill(0);
  const have = new Array(n + 1).fill(0);
  const far = new Int32Array(n + 1);
  const todo = [1];
  while (todo.length) {
    const c = centreOf(walk(todo.pop(), 0));
    gone[c] = 1;
    far[c] = 0;
    const all = [0];
    const arms = [];
    for (const [b, first] of adj[c]) {
      if (gone[b]) continue;
      pe[b] = first;
      const branch = walk(b, c);
      for (const x of branch) far[x] = far[up[x]] + len[pe[x]];
      const own = Int32Array.from(branch, (x) => far[x]).sort();
      for (const d of own) all.push(d);
      arms.push([branch, own]);
      todo.push(b);
    }
    const every = Int32Array.from(all).sort();
    for (const [branch, own] of arms) {
      for (const x of branch) have[x] = upTo(every, k - far[x]) - upTo(own, k - far[x]);
      for (let i = branch.length - 1; i >= 0; i--) {
        const x = branch[i];
        load[pe[x]] += have[x];
        if (up[x] !== c) have[up[x]] += have[x];
      }
    }
  }
  return load;
}

const n = data[0];
const k = data[1];
const cols = [[], [], []];
for (let i = 2; i < data.length; i++) cols[(i - 2) % 3].push(data[i]);
console.log(pipeLoads(n, k, cols[0], cols[1], cols[2]).join(" "));
