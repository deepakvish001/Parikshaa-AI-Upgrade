const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// roads[i] = [u, v]; plans[k] = [a, b, x, y]. Return one number for each plan.
function doubledRoads(n, roads, plans) {
  const m = roads.length;
  const head = new Int32Array(n + 1).fill(-1), nxt = new Int32Array(2 * m), to = new Int32Array(2 * m);
  for (let i = 0; i < m; i++) {
    const [u, v] = roads[i];
    to[2 * i] = v; nxt[2 * i] = head[u]; head[u] = 2 * i;
    to[2 * i + 1] = u; nxt[2 * i + 1] = head[v]; head[v] = 2 * i + 1;
  }
  const tin = new Int32Array(n + 1), low = new Int32Array(n + 1), par = new Int32Array(n + 1);
  const via = new Int32Array(n + 1).fill(-1), order = [1], stack = [1];
  tin[1] = low[1] = 1;
  while (stack.length > 0) {
    const v = stack[stack.length - 1];
    const e = head[v];
    if (e >= 0) {
      head[v] = nxt[e];
      if (e === (via[v] ^ 1)) continue;
      const u = to[e];
      if (!tin[u]) {
        order.push(u);
        tin[u] = low[u] = order.length;
        par[u] = v;
        via[u] = e;
        stack.push(u);
      } else if (tin[u] < low[v]) low[v] = tin[u];
    } else {
      stack.pop();
      const p = par[v];
      if (p && low[v] < low[p]) low[p] = low[v];
    }
  }
  const sub = new Int32Array(n + 1).fill(1), heavy = new Int32Array(n + 1);
  for (let i = n - 1; i > 0; i--) {
    const v = order[i], p = par[v];
    sub[p] += sub[v];
    if (!heavy[p] || sub[v] > sub[heavy[p]]) heavy[p] = v;
  }
  const top = new Int32Array(n + 1).fill(1), level = new Int32Array(n + 1), weight = new Int32Array(n + 1);
  for (let i = 1; i < n; i++) {
    const v = order[i], p = par[v];
    top[v] = heavy[p] === v ? top[p] : v;
    level[v] = level[p] + 1;
    weight[v] = weight[p] + (low[v] > tin[p] ? 1 : 0);
  }
  const dist = (a, b) => {
    let i = a, j = b;
    while (top[i] !== top[j]) {
      if (level[top[i]] < level[top[j]]) [i, j] = [j, i];
      i = par[top[i]];
    }
    return weight[a] + weight[b] - 2 * weight[level[i] < level[j] ? i : j];
  };
  return plans.map(([a, b, x, y]) => {
    const along = dist(a, b);
    const both = along + dist(x, y);
    const other = Math.min(dist(a, x) + dist(b, y), dist(a, y) + dist(b, x));
    return along - Math.max(0, (both - other) >> 1);
  });
}

const [n, m, q] = data;
const roads = [], plans = [];
for (let i = 0; i < m; i++) roads.push([data[3 + 2 * i], data[4 + 2 * i]]);
for (let k = 0; k < q; k++) plans.push(data.slice(3 + 2 * m + 4 * k, 7 + 2 * m + 4 * k));
console.log(doubledRoads(n, roads, plans).join("\n"));
