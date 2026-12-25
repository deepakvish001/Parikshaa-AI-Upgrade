const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function fewestFlights(n, k, flights) {
  const out = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, a] of flights) out[u].push([v, a]);
  const seen = new Uint8Array((n + 1) * 4 * (k + 1));
  const queue = [[1, 0, 0, 0]];
  for (let h = 0; h < queue.length; h++) {
    const [city, last, run, steps] = queue[h];
    if (city === n) return steps;
    for (const [v, a] of out[city]) {
      const length = a === last ? run + 1 : 1;
      if (length > k) continue;
      const key = (v * 4 + a) * (k + 1) + length;
      if (!seen[key]) {
        seen[key] = 1;
        queue.push([v, a, length, steps + 1]);
      }
    }
  }
  return -1;
}

const [n, m, k] = data;
const flights = [];
for (let i = 0; i < m; i++) flights.push(data.slice(3 + 3 * i, 6 + 3 * i));
console.log(fewestFlights(n, k, flights));
