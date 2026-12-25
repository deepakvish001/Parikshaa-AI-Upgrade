const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// links[i] = [a, b, w]. Return the fewest new bridges, or -1.
function fewestBridges(n, links, x, y, z) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [a, b, w] of links) {
    adj[a].push([b, w]);
    adj[b].push([a, w]);
  }
  const big = 1e9;
  const total = new Array(n + 1).fill(0);
  for (const who of [x, y, z]) {
    const cost = new Array(n + 1).fill(big);
    cost[who] = 0;
    let now = [who];
    for (let level = 0; now.length > 0; level++) {
      const later = [];
      for (let h = 0; h < now.length; h++) {
        const u = now[h];
        if (cost[u] !== level) continue;
        for (const [v, w] of adj[u]) {
          if (level + w < cost[v]) {
            cost[v] = level + w;
            (w ? later : now).push(v);
          }
        }
      }
      now = later;
    }
    for (let u = 1; u <= n; u++) total[u] = Math.min(big, total[u] + cost[u]);
  }
  let best = big;
  for (let u = 1; u <= n; u++) best = Math.min(best, total[u]);
  return best < big ? best : -1;
}

const [n, m, x, y, z] = data;
const links = [];
for (let i = 0; i < m; i++) links.push(data.slice(5 + 3 * i, 8 + 3 * i));
console.log(fewestBridges(n, links, x, y, z));
