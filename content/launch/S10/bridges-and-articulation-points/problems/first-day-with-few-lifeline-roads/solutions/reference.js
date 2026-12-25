const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// old, plan: arrays of [u, v]. Return the first day, 0 or -1.
function fewLifelinesDay(n, k, old, plan) {
  const m = old.length;
  const head = new Int32Array(n + 1).fill(-1), nxt = new Int32Array(2 * m), to = new Int32Array(2 * m);
  for (let i = 0; i < m; i++) {
    const [u, v] = old[i];
    to[2 * i] = v; nxt[2 * i] = head[u]; head[u] = 2 * i;
    to[2 * i + 1] = u; nxt[2 * i + 1] = head[v]; head[v] = 2 * i + 1;
  }
  const tin = new Int32Array(n + 1), low = new Int32Array(n + 1), par = new Int32Array(n + 1);
  const dep = new Int32Array(n + 1), via = new Int32Array(n + 1).fill(-1), stack = [1];
  let timer = 1;
  tin[1] = low[1] = 1;
  while (stack.length > 0) {
    const v = stack[stack.length - 1];
    const e = head[v];
    if (e >= 0) {
      head[v] = nxt[e];
      if (e === (via[v] ^ 1)) continue;
      const u = to[e];
      if (!tin[u]) {
        tin[u] = low[u] = ++timer;
        par[u] = v;
        via[u] = e;
        dep[u] = dep[v] + 1;
        stack.push(u);
      } else if (tin[u] < low[v]) low[v] = tin[u];
    } else {
      stack.pop();
      if (par[v] && low[v] < low[par[v]]) low[par[v]] = low[v];
    }
  }
  const group = new Int32Array(n + 1);
  let lifelines = 0;
  for (let v = 1; v <= n; v++) group[v] = v;
  for (let v = 2; v <= n; v++) {
    if (low[v] > tin[par[v]]) lifelines++;
    else group[v] = par[v];
  }
  const top = (x) => {
    while (group[x] !== x) x = group[x] = group[group[x]];
    return x;
  };
  if (lifelines <= k) return 0;
  for (let day = 0; day < plan.length; day++) {
    let x = top(plan[day][0]), y = top(plan[day][1]);
    while (x !== y) {
      if (dep[x] < dep[y]) [x, y] = [y, x];
      group[x] = par[x];
      lifelines--;
      x = top(x);
    }
    if (lifelines <= k) return day + 1;
  }
  return -1;
}

const [n, m, q, k] = data;
const roads = [];
for (let i = 0; i < m + q; i++) roads.push([data[4 + 2 * i], data[5 + 2 * i]]);
console.log(fewLifelinesDay(n, k, roads.slice(0, m), roads.slice(m)));
