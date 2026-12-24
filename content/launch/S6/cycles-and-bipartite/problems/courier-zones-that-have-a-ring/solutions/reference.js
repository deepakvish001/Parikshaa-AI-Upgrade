const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function ringZones(n, roads) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of roads) {
    adj[u].push(v);
    adj[v].push(u);
  }
  const seen = new Uint8Array(n + 1);
  let ringed = 0;
  for (let start = 1; start <= n; start++) {
    if (seen[start]) continue;
    seen[start] = 1;
    const stack = [start];
    let hubs = 0;
    let ends = 0;
    while (stack.length) {
      const u = stack.pop();
      hubs++;
      ends += adj[u].length;
      for (const v of adj[u])
        if (!seen[v]) {
          seen[v] = 1;
          stack.push(v);
        }
    }
    if (ends >= 2 * hubs) ringed++;
  }
  return ringed;
}

const n = data[0];
const roads = [];
for (let i = 0; i < data[1]; i++) roads.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(ringZones(n, roads));
