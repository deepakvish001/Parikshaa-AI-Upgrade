const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function safestPairs(n, cables) {
  const adj = Array.from({ length: n + 1 }, () => []);
  cables.forEach(([u, v], e) => {
    adj[u].push([v, e]);
    adj[v].push([u, e]);
  });
  const tin = new Int32Array(n + 1), low = new Int32Array(n + 1), par = new Int32Array(n + 1);
  const used = new Int32Array(n + 1).fill(-1), at = new Int32Array(n + 1);
  const order = [1], stack = [1];
  tin[1] = low[1] = 1;
  while (stack.length) {
    const v = stack[stack.length - 1];
    if (at[v] < adj[v].length) {
      const [u, e] = adj[v][at[v]++];
      if (e === used[v]) continue;
      if (tin[u]) {
        low[v] = Math.min(low[v], tin[u]);
      } else {
        order.push(u);
        tin[u] = low[u] = order.length;
        par[u] = v;
        used[u] = e;
        stack.push(u);
      }
    } else {
      stack.pop();
      if (par[v]) low[par[v]] = Math.min(low[par[v]], low[v]);
    }
  }
  const comp = new Int32Array(n + 1), size = [], tree = [];
  for (const v of order) {
    if (low[v] === tin[v]) {
      comp[v] = size.length;
      size.push(0);
      tree.push([]);
      if (v !== 1) {
        tree[comp[par[v]]].push(comp[v]);
        tree[comp[v]].push(comp[par[v]]);
      }
    } else {
      comp[v] = comp[par[v]];
    }
    size[comp[v]] += 1;
  }
  let already = 0, best = 0;
  for (const s of size) already += (s * (s - 1)) / 2;
  const k = size.length;
  const done = new Uint8Array(k), below = new Int32Array(k), heavy = new Int32Array(k), from = new Int32Array(k);
  const todo = [0];
  while (todo.length) {
    const start = todo.pop();
    const nodes = [start];
    from[start] = -1;
    for (let i = 0; i < nodes.length; i++) {
      const v = nodes[i];
      below[v] = 1;
      heavy[v] = 0;
      for (const u of tree[v]) {
        if (u !== from[v] && !done[u]) {
          from[u] = v;
          nodes.push(u);
        }
      }
    }
    const total = nodes.length;
    let centre = -1;
    for (let i = total - 1; i >= 0; i--) {
      const v = nodes[i], p = from[v];
      if (centre < 0 && Math.max(heavy[v], total - below[v]) * 2 <= total) centre = v;
      if (p >= 0) {
        below[p] += below[v];
        heavy[p] = Math.max(heavy[p], below[v]);
      }
    }
    done[centre] = 1;
    const extra = size[centre];
    const branches = [], sums = [];
    for (const first of tree[centre]) {
      if (done[first]) continue;
      todo.push(first);
      const ends = [];
      const walk = [[first, centre, size[first], 0]];
      for (let i = 0; i < walk.length; i++) {
        const [v, p, s, q] = walk[i];
        let leaf = true;
        for (const u of tree[v]) {
          if (u !== p && !done[u]) {
            leaf = false;
            walk.push([u, v, s + size[u], q + s * size[u]]);
          }
        }
        if (leaf && tree[v].length === 1) {
          ends.push([s, q]);
          sums.push(s);
        }
      }
      branches.push(ends);
    }
    if (!branches.length) continue;
    sums.sort((a, b) => a - b);
    const xs = sums.filter((x, i) => i === 0 || x !== sums[i - 1]);
    const len = xs.length;
    const slope = new Float64Array(4 * len), base = new Float64Array(4 * len);
    for (const ends of branches) {
      for (const [s, q] of ends) {
        let lo = 0, hi = len - 1, node = 1, top = 0;
        for (;;) {
          top = Math.max(top, slope[node] * s + base[node]);
          if (lo === hi) break;
          const mid = (lo + hi) >> 1;
          if (s <= xs[mid]) {
            node = 2 * node;
            hi = mid;
          } else {
            node = 2 * node + 1;
            lo = mid + 1;
          }
        }
        best = Math.max(best, top + q + extra * s);
      }
      for (const [s, q] of ends) {
        let a = s, b = q + extra * s;
        let lo = 0, hi = len - 1, node = 1;
        for (;;) {
          const mid = (lo + hi) >> 1;
          if (a * xs[mid] + b > slope[node] * xs[mid] + base[node]) {
            const keepA = slope[node], keepB = base[node];
            slope[node] = a;
            base[node] = b;
            a = keepA;
            b = keepB;
          }
          if (lo === hi) break;
          if (a * xs[lo] + b > slope[node] * xs[lo] + base[node]) {
            node = 2 * node;
            hi = mid;
          } else {
            node = 2 * node + 1;
            lo = mid + 1;
          }
        }
      }
    }
  }
  return already + best;
}

const cables = [];
for (let i = 0; i < data[1]; i++) cables.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(String(safestPairs(data[0], cables)));
