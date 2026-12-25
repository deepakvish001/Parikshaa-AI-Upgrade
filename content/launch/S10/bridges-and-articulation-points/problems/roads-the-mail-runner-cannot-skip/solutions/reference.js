const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// roads[i] = [u, v] is road i + 1. Return the compulsory road numbers in walking order, or [-1].
function mustCross(n, s, t, roads) {
  const m = roads.length;
  const head = new Int32Array(n + 1).fill(-1), nxt = new Int32Array(2 * m), to = new Int32Array(2 * m);
  for (let i = 0; i < m; i++) {
    const [u, v] = roads[i];
    to[2 * i] = v; nxt[2 * i] = head[u]; head[u] = 2 * i;
    to[2 * i + 1] = u; nxt[2 * i + 1] = head[v]; head[v] = 2 * i + 1;
  }
  const tin = new Int32Array(n + 1), low = new Int32Array(n + 1), par = new Int32Array(n + 1);
  const via = new Int32Array(n + 1).fill(-1), stack = [s];
  let timer = 1;
  tin[s] = low[s] = 1;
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
        stack.push(u);
      } else if (tin[u] < low[v]) low[v] = tin[u];
    } else {
      stack.pop();
      if (par[v] && low[v] < low[par[v]]) low[par[v]] = low[v];
    }
  }
  if (!tin[t]) return [-1];
  const found = [];
  for (let v = t; v !== s; v = par[v]) if (low[v] > tin[par[v]]) found.push((via[v] >> 1) + 1);
  return found.reverse();
}

const [n, m, s, t] = data;
const roads = [];
for (let i = 0; i < m; i++) roads.push([data[4 + 2 * i], data[5 + 2 * i]]);
const found = mustCross(n, s, t, roads);
if (found.length === 1 && found[0] === -1) console.log(-1);
else {
  console.log(found.length);
  if (found.length > 0) console.log(found.join(" "));
}
