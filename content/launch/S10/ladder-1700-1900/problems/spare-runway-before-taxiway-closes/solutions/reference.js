const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [worst number of stranded planes, junction of the new runway].
function spareRunway(n, plane, edges, runways) {
  const adj = Array.from({ length: n + 1 }, () => []);
  edges.forEach(([u, v], i) => {
    adj[u].push([v, i]);
    adj[v].push([u, i]);
  });
  const total = [0, ...plane];
  const zero = () => new Array(n + 1).fill(0);
  const have = zero(), disc = zero(), low = zero(), par = zero(), ptr = zero();
  const deep = zero(), one = zero(), two = zero(), out = zero();
  const via = new Array(n + 1).fill(-1);
  for (const x of runways) have[x] = 1;
  const root = runways[0];
  const order = [root], st = [root];
  disc[root] = low[root] = 1;
  while (st.length) {
    const u = st[st.length - 1];
    if (ptr[u] < adj[u].length) {
      const [v, e] = adj[u][ptr[u]++];
      if (e === via[u]) continue;
      if (!disc[v]) {
        order.push(v);
        disc[v] = low[v] = order.length;
        par[v] = u;
        via[v] = e;
        st.push(v);
      } else low[u] = Math.min(low[u], disc[v]);
    } else {
      st.pop();
      if (par[u]) low[par[u]] = Math.min(low[par[u]], low[u]);
    }
  }
  for (let i = n - 1; i >= 1; i--) {
    const u = order[i], p = par[u];
    total[p] += total[u];
    have[p] += have[u];
    const value = low[u] > disc[p] && !have[u] ? total[u] : 0;
    deep[u] = Math.max(value, one[u]);
    if (deep[u] > one[p]) {
      two[p] = one[p];
      one[p] = deep[u];
    } else if (deep[u] > two[p]) two[p] = deep[u];
  }
  for (let i = 1; i < n; i++) {
    const u = order[i], p = par[u];
    out[u] = Math.max(out[p], deep[u] === one[p] ? two[p] : one[p]);
  }
  let best = [Infinity, 0];
  for (let u = 1; u <= n; u++) {
    const w = Math.max(out[u], one[u]);
    if (w < best[0]) best = [w, u];
  }
  return best;
}

const [n, m, r] = data;
const plane = data.slice(3, 3 + n);
const runways = data.slice(3 + n, 3 + n + r);
const edges = [];
for (let i = 0, at = 3 + n + r; i < m; i++, at += 2) edges.push([data[at], data[at + 1]]);
console.log(spareRunway(n, plane, edges, runways).join(" "));
