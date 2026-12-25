const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Arrays are indexed 1..n. parent[i] and dist[i] matter for i >= 2.
// Returns [total van distance, boxes left outside depot 1].
function moveReturns(n, k, parent, dist, have, room) {
  const kids = Array.from({ length: n + 1 }, () => []);
  for (let i = 2; i <= n; i++) kids[parent[i]].push(i);
  const order = [1];
  for (let at = 0; at < order.length; at++) for (const c of kids[order[at]]) order.push(c);
  const got = new Array(n + 1).fill(0);
  let cost = 0, left = 0;
  for (let at = n - 1; at >= 0; at--) {
    const u = order[at];
    const up = Math.max(0, have[u] + got[u] - room[u]);
    if (u === 1) {
      left = up;
    } else {
      cost += Math.ceil(up / k) * dist[u];
      got[parent[u]] += up;
    }
  }
  return [cost, left];
}

let p = 0;
const n = data[p++], k = data[p++];
const parent = [0, 0], dist = [0, 0], have = [0], room = [0];
for (let i = 2; i <= n; i++) parent.push(data[p++]);
for (let i = 2; i <= n; i++) dist.push(data[p++]);
for (let i = 1; i <= n; i++) have.push(data[p++]);
for (let i = 1; i <= n; i++) room.push(data[p++]);
console.log(moveReturns(n, k, parent, dist, have, room).join(" "));
