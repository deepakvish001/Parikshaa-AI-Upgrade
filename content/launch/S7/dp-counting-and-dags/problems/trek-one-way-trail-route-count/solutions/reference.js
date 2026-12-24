const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// trail i goes from a[i] to b[i], with a[i] < b[i]. Return the routes from 1 to n mod 1000000007.
function countRoutes(n, a, b) {
  const out = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < a.length; i++) out[a[i]].push(b[i]);
  const ways = new Array(n + 1).fill(0);
  ways[1] = 1;
  for (let u = 1; u <= n; u++) {
    for (const v of out[u]) ways[v] = (ways[v] + ways[u]) % 1000000007;
  }
  return ways[n];
}

const n = data[0];
const m = data[1];
const a = [];
const b = [];
for (let i = 0; i < m; i++) {
  a.push(data[2 + 2 * i]);
  b.push(data[3 + 2 * i]);
}
console.log(countRoutes(n, a, b));
