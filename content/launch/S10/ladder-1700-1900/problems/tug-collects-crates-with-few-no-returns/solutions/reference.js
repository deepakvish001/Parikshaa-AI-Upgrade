const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the largest number of crates, or -1.
function mostCrates(n, k, crates, runways, edges) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of edges) adj[u].push(v);
  const has = new Array(n + 1).fill(false);
  for (const x of runways) has[x] = true;
  const disc = new Int32Array(n + 1), low = new Int32Array(n + 1), ptr = new Int32Array(n + 1);
  const block = new Int32Array(n + 1).fill(-1);
  const held = [], st = [], best = [];
  let clock = 0;
  for (let start = 1; start <= n; start++) {
    if (disc[start]) continue;
    disc[start] = low[start] = ++clock;
    held.push(start);
    st.push(start);
    while (st.length) {
      const u = st[st.length - 1];
      if (ptr[u] < adj[u].length) {
        const v = adj[u][ptr[u]++];
        if (!disc[v]) {
          disc[v] = low[v] = ++clock;
          held.push(v);
          st.push(v);
        } else if (block[v] < 0) low[u] = Math.min(low[u], disc[v]);
        continue;
      }
      st.pop();
      if (st.length) low[st[st.length - 1]] = Math.min(low[st[st.length - 1]], low[u]);
      if (low[u] !== disc[u]) continue;
      const name = best.length;
      const members = [];
      let x;
      do {
        x = held.pop();
        block[x] = name;
        members.push(x);
      } while (x !== u);
      let gain = 0, end = -Infinity;
      for (const y of members) {
        gain += crates[y - 1];
        if (has[y]) end = 0;
      }
      const row = new Array(k + 1).fill(end);
      for (const y of members)
        for (const z of adj[y])
          if (block[z] !== name)
            for (let j = 1; j <= k; j++) row[j] = Math.max(row[j], best[block[z]][j - 1]);
      best.push(row.map((value) => value + gain));
    }
  }
  return Math.max(best[block[1]][k], -1);
}

const [n, m, k, r] = data;
const crates = data.slice(4, 4 + n);
const runways = data.slice(4 + n, 4 + n + r);
const edges = [];
for (let i = 0, at = 4 + n + r; i < m; i++, at += 2) edges.push([data[at], data[at + 1]]);
console.log(String(mostCrates(n, k, crates, runways, edges)));
