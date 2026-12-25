const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p[i-1] and bay[i-1] belong to junction i. Return the minute, or -1.
function earliestMinute(n, p, bay, edges) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adj[u - 1].push(v - 1);
    adj[v - 1].push(u - 1);
  }
  for (let u = 0; u < n; u++) if (bay[u]) adj[u].push(u);
  const seen = new Uint8Array(60 * n);
  seen[0] = 1;
  let front = [0];
  for (let minute = 0; front.length; minute++) {
    const phase = (minute + 1) % 60;
    const after = [];
    for (const u of front) {
      for (const v of adj[u]) {
        if ((p[v] && phase % p[v] === p[v] - 1) || seen[phase * n + v]) continue;
        if (v === n - 1) return minute + 1;
        seen[phase * n + v] = 1;
        after.push(v);
      }
    }
    front = after;
  }
  return -1;
}

const [n, m] = data;
const p = data.slice(2, 2 + n);
const bay = data.slice(2 + n, 2 + 2 * n);
const edges = [];
for (let i = 0, at = 2 + 2 * n; i < m; i++, at += 2) edges.push([data[at], data[at + 1]]);
console.log(String(earliestMinute(n, p, bay, edges)));
