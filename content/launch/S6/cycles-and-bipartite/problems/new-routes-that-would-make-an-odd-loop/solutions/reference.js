const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function badNewRoutes(n, roads) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of roads) {
    adj[u].push(v);
    adj[v].push(u);
  }
  const side = new Int8Array(n + 1).fill(-1);
  let total = 0;
  for (let start = 1; start <= n; start++) {
    if (side[start] !== -1) continue;
    side[start] = 0;
    const group = [start];
    let ones = 0;
    for (let i = 0; i < group.length; i++) {
      const u = group[i];
      for (const v of adj[u]) {
        if (side[v] === -1) {
          side[v] = 1 - side[u];
          ones += side[v];
          group.push(v);
        } else if (side[v] === side[u]) {
          return -1;
        }
      }
    }
    const zeros = group.length - ones;
    total += (zeros * (zeros - 1)) / 2 + (ones * (ones - 1)) / 2;
  }
  return total;
}

const n = data[0];
const roads = [];
for (let i = 0; i < data[1]; i++) roads.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(badNewRoutes(n, roads));
