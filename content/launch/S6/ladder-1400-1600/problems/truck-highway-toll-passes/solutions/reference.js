const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i], toll[i], price[i] are for towns 2..n. trips holds the pairs [u, v]. Values stay below 2^53.
function cheapestTolls(n, k, parent, toll, price, trips) {
  const size = new Array(n + 1).fill(1);
  const heavy = new Array(n + 1).fill(0);
  const head = new Array(n + 1).fill(1);
  const mark = new Array(n + 1).fill(0);
  for (let i = n; i >= 2; i--) {
    const p = parent[i];
    size[p] += size[i];
    if (heavy[p] === 0 || size[i] > size[heavy[p]]) heavy[p] = i;
  }
  for (let i = 2; i <= n; i++) head[i] = heavy[parent[i]] === i ? head[parent[i]] : i;
  for (const [u, v] of trips) {
    let a = u;
    let b = v;
    while (head[a] !== head[b]) {
      if (head[a] > head[b]) a = parent[head[a]];
      else b = parent[head[b]];
    }
    mark[u]++;
    mark[v]++;
    mark[Math.min(a, b)] -= 2;
  }
  let total = 0;
  const savings = [];
  for (let i = n; i >= 2; i--) {
    mark[parent[i]] += mark[i];
    total += mark[i] * toll[i];
    savings.push(Math.max(0, mark[i] * toll[i] - price[i]));
  }
  savings.sort((a, b) => b - a);
  for (let j = 0; j < k; j++) total -= savings[j];
  return total;
}

const n = data[0];
const q = data[1];
const k = data[2];
const parent = [0, 0];
const toll = [0, 0];
const price = [0, 0];
let at = 3;
for (let i = 2; i <= n; i++) {
  parent.push(data[at++]);
  toll.push(data[at++]);
  price.push(data[at++]);
}
const trips = [];
for (let j = 0; j < q; j++) {
  trips.push([data[at], data[at + 1]]);
  at += 2;
}
console.log(cheapestTolls(n, k, parent, toll, price, trips));
