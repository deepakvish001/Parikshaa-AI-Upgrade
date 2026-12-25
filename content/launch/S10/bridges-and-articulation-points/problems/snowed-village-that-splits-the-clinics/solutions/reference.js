const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// clinic[i - 1] is "C" when village i has a clinic. Return the risky villages in increasing order.
function splittingVillages(n, clinic, roads) {
  const m = roads.length;
  const head = new Int32Array(n + 1).fill(-1), nxt = new Int32Array(2 * m), to = new Int32Array(2 * m);
  for (let i = 0; i < m; i++) {
    const [u, v] = roads[i];
    to[2 * i] = v; nxt[2 * i] = head[u]; head[u] = 2 * i;
    to[2 * i + 1] = u; nxt[2 * i + 1] = head[v]; head[v] = 2 * i + 1;
  }
  const tin = new Int32Array(n + 1), low = new Int32Array(n + 1), par = new Int32Array(n + 1);
  const top = new Int32Array(n + 1), mark = new Int32Array(n + 1), parts = new Int32Array(n + 1), cut = new Int32Array(n + 1);
  for (let v = 1; v <= n; v++) mark[v] = clinic[v - 1] === "C" ? 1 : 0;
  const under = mark.slice();
  const stack = [];
  let timer = 0;
  for (let root = 1; root <= n; root++) {
    if (tin[root]) continue;
    tin[root] = low[root] = ++timer;
    top[root] = root;
    stack.push(root);
    while (stack.length > 0) {
      const v = stack[stack.length - 1];
      const e = head[v];
      if (e >= 0) {
        head[v] = nxt[e];
        const u = to[e];
        if (!tin[u]) {
          tin[u] = low[u] = ++timer;
          par[u] = v;
          top[u] = root;
          stack.push(u);
        } else if (tin[u] < low[v]) low[v] = tin[u];
      } else {
        stack.pop();
        const p = par[v];
        if (!p) continue;
        under[p] += under[v];
        if (low[v] < low[p]) low[p] = low[v];
        if (low[v] >= tin[p] && under[v]) {
          parts[p]++;
          cut[p] += under[v];
        }
      }
    }
  }
  const risky = [];
  for (let v = 1; v <= n; v++) {
    const rest = under[top[v]] - mark[v] - cut[v];
    if (parts[v] + (rest > 0 ? 1 : 0) >= 2) risky.push(v);
  }
  return risky;
}

const n = Number(data[0]), m = Number(data[1]);
const roads = [];
for (let i = 0; i < m; i++) roads.push([Number(data[3 + 2 * i]), Number(data[4 + 2 * i])]);
const risky = splittingVillages(n, data[2], roads);
console.log(risky.length);
if (risky.length > 0) console.log(risky.join(" "));
