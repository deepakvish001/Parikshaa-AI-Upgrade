const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// w[1..n]; ropeway i joins u[i] and v[i]. Return [earning, stalls].
function bestStalls(n, w, u, v) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < n - 1; i++) {
    adj[u[i]].push(v[i]);
    adj[v[i]].push(u[i]);
  }
  const parent = new Int32Array(n + 1);
  const order = [1];
  for (let at = 0; at < order.length; at++) {
    const x = order[at];
    for (const y of adj[x])
      if (y !== parent[x]) {
        parent[y] = x;
        order.push(y);
      }
  }
  const big = 100000;
  const none = new Array(n + 1).fill(0);
  const alone = new Array(n + 1).fill(0);
  const gain = new Array(n + 1).fill(-1e18);
  for (let x = 1; x <= n; x++) alone[x] = w[x] * big - 1;
  for (let at = n - 1; at >= 1; at--) {
    const c = order[at];
    const p = parent[c];
    const paired = alone[c] + gain[c];
    none[p] += Math.max(none[c], alone[c], paired);
    gain[p] = Math.max(gain[p], alone[c] - none[c]);
    alone[p] += none[c];
  }
  const best = Math.max(none[1], alone[1], alone[1] + gain[1]);
  const money = Math.ceil(best / big);
  return [money, money * big - best];
}

const n = data[0];
const w = [0, ...data.slice(1, n + 1)];
const u = [];
const v = [];
for (let at = n + 1; at + 1 < data.length; at += 2) {
  u.push(data[at]);
  v.push(data[at + 1]);
}
console.log(bestStalls(n, w, u, v).join(" "));
