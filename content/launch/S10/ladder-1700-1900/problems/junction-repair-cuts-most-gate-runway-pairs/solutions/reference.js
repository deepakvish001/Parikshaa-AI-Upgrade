const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [most lost flight paths, junction].
function worstJunction(n, gates, runways, edges) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }
  const zero = () => new Array(n + 1).fill(0);
  const g = [0, ...gates], r = [0, ...runways];
  const apartG = zero(), apartR = zero(), apart = zero(), disc = zero(), low = zero(), par = zero(), ptr = zero();
  let best = [0, 1], clock = 0;
  for (let root = 1; root <= n; root++) {
    if (disc[root]) continue;
    disc[root] = low[root] = ++clock;
    const st = [root], part = [root];
    while (st.length) {
      const u = st[st.length - 1];
      if (ptr[u] < adj[u].length) {
        const v = adj[u][ptr[u]++];
        if (!disc[v]) {
          disc[v] = low[v] = ++clock;
          par[v] = u;
          st.push(v);
          part.push(v);
        } else low[u] = Math.min(low[u], disc[v]);
        continue;
      }
      st.pop();
      const p = par[u];
      if (!p) continue;
      g[p] += g[u];
      r[p] += r[u];
      low[p] = Math.min(low[p], low[u]);
      if (low[u] >= disc[p]) {
        apartG[p] += g[u];
        apartR[p] += r[u];
        apart[p] += g[u] * r[u];
      }
    }
    for (const x of part) {
      const restG = g[root] - apartG[x] - gates[x - 1];
      const restR = r[root] - apartR[x] - runways[x - 1];
      const lost = g[root] * r[root] - apart[x] - restG * restR;
      if (lost > best[0] || (lost === best[0] && x < best[1])) best = [lost, x];
    }
  }
  return best;
}

const [n, m] = data;
const gates = data.slice(2, 2 + n);
const runways = data.slice(2 + n, 2 + 2 * n);
const edges = [];
for (let i = 0, at = 2 + 2 * n; i < m; i++, at += 2) edges.push([data[at], data[at + 1]]);
console.log(worstJunction(n, gates, runways, edges).join(" "));
