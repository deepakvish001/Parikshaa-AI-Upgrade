const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return a string of n letters "A" / "B".
function splitHalls(n, a, b, edges) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adj[u - 1].push(v - 1);
    adj[v - 1].push(u - 1);
  }
  const limit = [a, b];
  const hall = new Array(n).fill(0);
  const same = adj.map((x) => x.length);
  const waiting = [];
  for (let i = 0; i < n; i++) if (same[i] > a[i]) waiting.push(i);
  for (let head = 0; head < waiting.length; head++) {
    const v = waiting[head];
    const old = hall[v];
    if (same[v] <= limit[old][v]) continue;
    hall[v] = 1 - old;
    same[v] = adj[v].length - same[v];
    for (const u of adj[v]) {
      if (hall[u] === old) {
        same[u]--;
      } else {
        same[u]++;
        if (same[u] > limit[hall[u]][u]) waiting.push(u);
      }
    }
  }
  return hall.map((h) => "AB"[h]).join("");
}

const n = data[0];
const m = data[1];
const a = data.slice(2, 2 + n);
const b = data.slice(2 + n, 2 + 2 * n);
const edges = [];
for (let i = 0; i < m; i++) edges.push([data[2 + 2 * n + 2 * i], data[3 + 2 * n + 2 * i]]);
console.log(splitHalls(n, a, b, edges));
