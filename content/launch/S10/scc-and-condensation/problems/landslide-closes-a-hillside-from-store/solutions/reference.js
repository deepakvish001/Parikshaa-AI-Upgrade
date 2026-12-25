const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// edges holds [u, v]: a one-way track u to v. Return n numbers for villages 1..n.
function cutOff(n, edges) {
  const out = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of edges) out[u].push(v);
  const index = new Int32Array(n + 1);
  const low = new Int32Array(n + 1);
  const comp = new Int32Array(n + 1).fill(-1);
  const pos = new Int32Array(n + 1);
  const stack = [];
  const todo = [1];
  const size = [];
  let timer = 0;
  while (todo.length) {
    const u = todo[todo.length - 1];
    if (!index[u]) {
      index[u] = low[u] = ++timer;
      stack.push(u);
    }
    if (pos[u] < out[u].length) {
      const v = out[u][pos[u]++];
      if (!index[v]) todo.push(v);
      else if (comp[v] < 0) low[u] = Math.min(low[u], index[v]);
      continue;
    }
    todo.pop();
    if (low[u] === index[u]) {
      let x;
      let count = 0;
      do {
        x = stack.pop();
        comp[x] = size.length;
        count++;
      } while (x !== u);
      size.push(count);
    }
    if (todo.length) {
      const p = todo[todo.length - 1];
      low[p] = Math.min(low[p], low[u]);
    }
  }

  const total = size.length;
  const into = Array.from({ length: total }, () => []);
  for (const [u, v] of edges) if (comp[u] >= 0 && comp[u] !== comp[v]) into[comp[v]].push(comp[u]);
  const par = new Int32Array(total);
  const jump = new Int32Array(total);
  const depth = new Int32Array(total);
  const value = new Int32Array(total);
  const meet = (x, y) => {
    if (depth[x] < depth[y]) [x, y] = [y, x];
    while (depth[x] > depth[y]) x = depth[jump[x]] >= depth[y] ? jump[x] : par[x];
    while (x !== y) {
      if (jump[x] !== jump[y]) {
        x = jump[x];
        y = jump[y];
      } else {
        x = par[x];
        y = par[y];
      }
    }
    return x;
  };
  const root = total - 1;
  par[root] = jump[root] = root;
  value[root] = size[root];
  for (let c = root - 1; c >= 0; c--) {
    let p = into[c][0];
    for (const q of into[c]) p = meet(p, q);
    par[c] = p;
    depth[c] = depth[p] + 1;
    const a = jump[p];
    jump[c] = depth[p] - depth[a] === depth[a] - depth[jump[a]] ? jump[a] : p;
    value[c] = value[p] + size[c];
  }
  return Array.from({ length: n }, (_, i) => (comp[i + 1] >= 0 ? value[comp[i + 1]] : 0));
}

const n = data[0];
const edges = [];
for (let i = 0; i < data[1]; i++) edges.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(cutOff(n, edges).join(" "));
