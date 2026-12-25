const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Road i joins u[i] and v[i]. Return an array: the answers for villages 1..n.
function firstWinningStep(n, u, v) {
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
  const loseBelow = new Int32Array(n + 1);
  for (let at = n - 1; at >= 1; at--) {
    const c = order[at];
    if (loseBelow[c] === 0) loseBelow[parent[c]]++;
  }
  const total = loseBelow.slice();
  const parentLoses = new Uint8Array(n + 1);
  for (let at = 1; at < n; at++) {
    const c = order[at];
    const p = parent[c];
    if (total[p] - (loseBelow[c] === 0 ? 1 : 0) === 0) {
      parentLoses[c] = 1;
      total[c]++;
    }
  }
  const answer = [];
  for (let s = 1; s <= n; s++) {
    let best = 0;
    for (const y of adj[s]) {
      const loses = y === parent[s] ? parentLoses[s] === 1 : loseBelow[y] === 0;
      if (loses && (best === 0 || y < best)) best = y;
    }
    answer.push(best);
  }
  return answer;
}

const n = data[0];
const u = [];
const v = [];
for (let at = 1; at + 1 < data.length; at += 2) {
  u.push(data[at]);
  v.push(data[at + 1]);
}
console.log(firstWinningStep(n, u, v).join(" "));
