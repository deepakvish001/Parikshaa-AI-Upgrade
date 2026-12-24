const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// kind[i] is the art of room i (0 = none). Return the fewest doors, or -1.
function fewestDoors(n, doors, kind, k) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [a, b] of doors) {
    adj[a].push(b);
    adj[b].push(a);
  }
  const bit = kind.map((x) => (x ? 1 << (x - 1) : 0));
  const d = new Int32Array((n + 1) * 256).fill(-1);
  const start = 256 + bit[1];
  d[start] = 0;
  const queue = [start];
  for (let at = 0; at < queue.length; at++) {
    const state = queue[at];
    const u = state >> 8;
    const seen = state & 255;
    let ones = 0;
    for (let x = seen; x > 0; x &= x - 1) ones++;
    if (u === n && ones >= k) return d[state];
    for (const v of adj[u]) {
      const next = v * 256 + (seen | bit[v]);
      if (d[next] < 0) {
        d[next] = d[state] + 1;
        queue.push(next);
      }
    }
  }
  return -1;
}

const [n, m, k] = data;
const kind = [0, ...data.slice(3, 3 + n)];
const doors = [];
for (let i = 0; i < m; i++) doors.push([data[3 + n + 2 * i], data[4 + n + 2 * i]]);
console.log(fewestDoors(n, doors, kind, k));
