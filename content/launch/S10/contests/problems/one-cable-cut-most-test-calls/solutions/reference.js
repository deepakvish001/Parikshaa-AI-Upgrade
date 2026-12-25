const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// cables[e] = [u, v] is cable e + 1; calls are pairs of towers. Return [cable, lost].
function weakestCable(n, cables, calls) {
  const near = Array.from({ length: n + 1 }, () => []);
  cables.forEach(([u, v], e) => {
    near[u].push([v, e]);
    near[v].push([u, e]);
  });
  const tin = new Int32Array(n + 1);
  const low = new Int32Array(n + 1);
  const parent = new Int32Array(n + 1);
  const via = new Int32Array(n + 1).fill(-1);
  const depth = new Int32Array(n + 1);
  const jump = new Int32Array(n + 1).fill(1);
  const at = new Int32Array(n + 1);
  const order = [1];
  const stack = [1];
  let clock = 1;
  tin[1] = low[1] = 1;
  while (stack.length) {
    const u = stack[stack.length - 1];
    if (at[u] < near[u].length) {
      const [v, e] = near[u][at[u]++];
      if (e === via[u]) continue;
      if (tin[v]) {
        low[u] = Math.min(low[u], tin[v]);
        continue;
      }
      tin[v] = low[v] = ++clock;
      parent[v] = u;
      via[v] = e;
      depth[v] = depth[u] + 1;
      const j = jump[u];
      jump[v] = depth[u] - depth[j] === depth[j] - depth[jump[j]] ? jump[j] : u;
      order.push(v);
      stack.push(v);
    } else {
      stack.pop();
      if (stack.length) {
        const p = stack[stack.length - 1];
        low[p] = Math.min(low[p], low[u]);
      }
    }
  }
  const meet = (a, b) => {
    if (depth[a] < depth[b]) [a, b] = [b, a];
    while (depth[a] > depth[b]) a = depth[jump[a]] >= depth[b] ? jump[a] : parent[a];
    while (a !== b) {
      if (jump[a] !== jump[b]) {
        a = jump[a];
        b = jump[b];
      } else {
        a = parent[a];
        b = parent[b];
      }
    }
    return a;
  };
  const inside = new Int32Array(n + 1);
  for (const [a, b] of calls) {
    inside[a]++;
    inside[b]++;
    inside[meet(a, b)] -= 2;
  }
  let best = 0;
  let lost = 0;
  for (let i = n - 1; i > 0; i--) {
    const v = order[i];
    inside[parent[v]] += inside[v];
    if (low[v] > tin[parent[v]]) {
      const e = via[v] + 1;
      const count = inside[v];
      if (count > lost || (count === lost && count && e < best)) {
        best = e;
        lost = count;
      }
    }
  }
  return [best, lost];
}

const [n, m, k] = data;
const cables = [];
for (let i = 0; i < m; i++) cables.push([data[3 + 2 * i], data[4 + 2 * i]]);
const calls = [];
for (let i = 0; i < k; i++) calls.push([data[3 + 2 * m + 2 * i], data[4 + 2 * m + 2 * i]]);
console.log(weakestCable(n, cables, calls).join(" "));
