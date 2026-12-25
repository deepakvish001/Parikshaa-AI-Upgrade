const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// need[i] for pole i (1-based); ropes is a list of [u, v]. Return the pole of each rope, or null.
function tieRibbons(n, need, ropes) {
  const links = Array.from({ length: n + 1 }, () => []);
  ropes.forEach(([u, v], j) => {
    links[u].push([v, j]);
    links[v].push([u, j]);
  });
  const parent = new Int32Array(n + 1);
  const up = new Int32Array(n + 1).fill(-1);
  const seen = new Uint8Array(n + 1);
  const tree = new Uint8Array(ropes.length);
  const got = new Int32Array(n + 1);
  const order = [];
  for (let root = 1; root <= n; root++) {
    if (seen[root]) continue;
    seen[root] = 1;
    order.push(root);
    for (let at = order.length - 1; at < order.length; at++) {
      const u = order[at];
      for (const [v, j] of links[u]) {
        if (!seen[v]) {
          seen[v] = 1;
          parent[v] = u;
          up[v] = j;
          tree[j] = 1;
          order.push(v);
        }
      }
    }
  }
  const chosen = new Array(ropes.length).fill(0);
  ropes.forEach(([u], j) => {
    if (!tree[j]) {
      chosen[j] = u;
      got[u] ^= 1;
    }
  });
  for (let i = n - 1; i >= 0; i--) {
    const v = order[i];
    const j = up[v];
    if (j < 0) {
      if (got[v] !== need[v]) return null;
      continue;
    }
    const pole = got[v] !== need[v] ? v : parent[v];
    chosen[j] = pole;
    got[pole] ^= 1;
  }
  return chosen;
}

const n = data[0];
const m = data[1];
const need = [0, ...data.slice(2, 2 + n)];
const ropes = [];
for (let j = 0; j < m; j++) ropes.push([data[2 + n + 2 * j], data[3 + n + 2 * j]]);
const chosen = tieRibbons(n, need, ropes);
if (chosen === null) console.log("NO");
else {
  console.log("YES");
  if (m > 0) console.log(chosen.join(" "));
}
