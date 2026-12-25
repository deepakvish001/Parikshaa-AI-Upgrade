const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// water flows from a to b in each pair [a, b]. Return the fewest coins, or -1.
function fewestCoins(n, channels) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [a, b] of channels) {
    adj[a].push([b, 0]);
    adj[b].push([a, 1]);
  }
  const d = new Int32Array(n + 1).fill(-1);
  d[1] = 0;
  // one list for each coin count, handled in order
  let level = [1];
  for (let coins = 0; level.length > 0; coins++) {
    const later = [];
    while (level.length > 0) {
      const u = level.pop();
      if (d[u] !== coins) continue;
      for (const [v, w] of adj[u]) {
        if (d[v] < 0 || coins + w < d[v]) {
          d[v] = coins + w;
          if (w) later.push(v);
          else level.push(v);
        }
      }
    }
    level = later;
  }
  return d[n];
}

const [n, m] = data;
const channels = [];
for (let i = 0; i < m; i++) channels.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(fewestCoins(n, channels));
