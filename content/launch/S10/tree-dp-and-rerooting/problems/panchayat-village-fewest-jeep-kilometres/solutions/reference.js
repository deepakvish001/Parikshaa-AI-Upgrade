const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// people[1..n]; road i joins u[i] and v[i], len[i] km. Return [village, cost].
function meetingVillage(n, k, people, u, v, len) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < n - 1; i++) {
    adj[u[i]].push([v[i], len[i]]);
    adj[v[i]].push([u[i], len[i]]);
  }
  const parent = new Int32Array(n + 1);
  const up = new Int32Array(n + 1);
  const order = [1];
  for (let at = 0; at < order.length; at++) {
    const x = order[at];
    for (const [y, w] of adj[x])
      if (y !== parent[x]) {
        parent[y] = x;
        up[y] = w;
        order.push(y);
      }
  }
  const below = people.slice();
  const cost = new Array(n + 1).fill(0);
  for (let at = n - 1; at >= 1; at--) {
    const x = order[at];
    below[parent[x]] += below[x];
    cost[1] += up[x] * Math.ceil(below[x] / k);
  }
  const total = below[1];
  let best = 1;
  for (let at = 1; at < n; at++) {
    const x = order[at];
    cost[x] = cost[parent[x]] + up[x] * (Math.ceil((total - below[x]) / k) - Math.ceil(below[x] / k));
    if (cost[x] < cost[best] || (cost[x] === cost[best] && x < best)) best = x;
  }
  return [best, cost[best]];
}

const n = data[0];
const k = data[1];
const people = [0, ...data.slice(2, 2 + n)];
const u = [];
const v = [];
const len = [];
for (let at = 2 + n; at + 2 < data.length; at += 3) {
  u.push(data[at]);
  v.push(data[at + 1]);
  len.push(data[at + 2]);
}
console.log(meetingVillage(n, k, people, u, v, len).join(" "));
