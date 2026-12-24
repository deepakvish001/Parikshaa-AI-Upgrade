const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function hasPayingLoop(n, flights) {
  const low = new Array(n + 1).fill(0);
  for (let round = 0; round < n; round++) {
    let changed = false;
    for (const [u, v, w] of flights) {
      if (low[u] + w < low[v]) {
        low[v] = low[u] + w;
        changed = true;
      }
    }
    if (!changed) return false;
  }
  return true;
}

const n = data[0], m = data[1];
const flights = [];
for (let i = 0; i < m; i++) flights.push(data.slice(2 + 3 * i, 5 + 3 * i));
console.log(hasPayingLoop(n, flights) ? "YES" : "NO");
