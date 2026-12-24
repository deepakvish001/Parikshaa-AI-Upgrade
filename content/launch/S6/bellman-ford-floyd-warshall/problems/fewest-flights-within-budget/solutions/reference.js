const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function fewestFlights(n, flights, budget, k) {
  let before = new Array(n + 1).fill(Infinity);
  before[1] = 0;
  for (let used = 1; used <= k; used++) {
    const now = before.slice();
    for (const [u, v, w] of flights) {
      if (before[u] + w < now[v]) now[v] = before[u] + w;
    }
    if (now[n] <= budget) return used;
    before = now;
  }
  return -1;
}

const [n, m, budget, k] = data;
const flights = [];
for (let i = 0; i < m; i++) flights.push(data.slice(4 + 3 * i, 7 + 3 * i));
console.log(fewestFlights(n, flights, budget, k));
