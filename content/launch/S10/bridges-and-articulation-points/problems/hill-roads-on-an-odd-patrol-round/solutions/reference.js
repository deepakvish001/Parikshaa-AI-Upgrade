const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// roads[i] = [u, v]. Return a string with "1" or "0" for every road.
function oddRoundRoads(n, roads) {
  const m = roads.length;
  const head = new Int32Array(n + 1).fill(-1), nxt = new Int32Array(2 * m), to = new Int32Array(2 * m);
  for (let i = 0; i < m; i++) {
    const [u, v] = roads[i];
    to[2 * i] = v; nxt[2 * i] = head[u]; head[u] = 2 * i;
    to[2 * i + 1] = u; nxt[2 * i + 1] = head[v]; head[v] = 2 * i + 1;
  }
  const tin = new Int32Array(n + 1), low = new Int32Array(n + 1), par = new Int32Array(n + 1);
  const dep = new Int32Array(n + 1), group = new Int32Array(n + 1), odd = new Uint8Array(n + 1);
  const order = [], stack = [];
  for (let root = 1; root <= n; root++) {
    if (tin[root]) continue;
    order.push(root);
    tin[root] = low[root] = order.length;
    stack.push(root);
    while (stack.length > 0) {
      const v = stack[stack.length - 1];
      const e = head[v];
      if (e >= 0) {
        head[v] = nxt[e];
        const u = to[e];
        if (!tin[u]) {
          order.push(u);
          tin[u] = low[u] = order.length;
          par[u] = v;
          dep[u] = dep[v] + 1;
          stack.push(u);
        } else if (tin[u] < low[v]) low[v] = tin[u];
      } else {
        stack.pop();
        if (par[v] && low[v] < low[par[v]]) low[par[v]] = low[v];
      }
    }
  }
  for (const v of order) {
    const p = par[v];
    if (p) group[v] = low[v] >= tin[p] ? v : group[p];
  }
  const lower = roads.map(([a, b]) => (tin[a] > tin[b] ? a : b));
  roads.forEach(([a, b], i) => {
    if ((dep[a] - dep[b]) % 2 === 0) odd[group[lower[i]]] = 1;
  });
  return lower.map((v) => (odd[group[v]] ? "1" : "0")).join("");
}

const [n, m] = data;
const roads = [];
for (let i = 0; i < m; i++) roads.push([data[2 + 2 * i], data[3 + 2 * i]]);
const answer = oddRoundRoads(n, roads);
console.log(answer.split("1").length - 1);
if (m > 0) console.log(answer);
