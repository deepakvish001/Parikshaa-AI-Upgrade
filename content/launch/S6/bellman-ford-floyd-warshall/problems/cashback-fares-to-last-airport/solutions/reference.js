const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// flights[i] = [u, v, w]. Return the smallest total, or null if n cannot be reached.
function cheapestFare(n, flights) {
  const best = new Array(n + 1).fill(Infinity);
  best[1] = 0;
  for (let round = 1; round < n; round++) {
    let changed = false;
    for (const [u, v, w] of flights) {
      if (best[u] + w < best[v]) {
        best[v] = best[u] + w;
        changed = true;
      }
    }
    if (!changed) break;
  }
  return best[n] === Infinity ? null : best[n];
}

const n = data[0], m = data[1];
const flights = [];
for (let i = 0; i < m; i++) flights.push(data.slice(2 + 3 * i, 5 + 3 * i));
const answer = cheapestFare(n, flights);
console.log(answer === null ? "unreachable" : String(answer));
