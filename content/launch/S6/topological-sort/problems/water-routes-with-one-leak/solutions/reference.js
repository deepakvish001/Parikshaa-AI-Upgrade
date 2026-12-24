const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// canals holds [u, v, w]. Return the number of routes modulo 1000000007.
function countRoutes(n, canals) {
  const mod = 1000000007;
  const out = Array.from({ length: n + 1 }, () => []);
  const waiting = new Int32Array(n + 1);
  for (const [u, v, w] of canals) { out[u].push([v, w]); waiting[v]++; }
  const order = [];
  for (let g = 1; g <= n; g++) if (waiting[g] === 0) order.push(g);
  const clean = new Array(n + 1).fill(0);
  const leaky = new Array(n + 1).fill(0);
  clean[1] = 1;
  for (let i = 0; i < order.length; i++) {
    const g = order[i];
    for (const [v, w] of out[g]) {
      if (w) {
        leaky[v] = (leaky[v] + clean[g]) % mod;
      } else {
        clean[v] = (clean[v] + clean[g]) % mod;
        leaky[v] = (leaky[v] + leaky[g]) % mod;
      }
      if (--waiting[v] === 0) order.push(v);
    }
  }
  return (clean[n] + leaky[n]) % mod;
}

const n = data[0], m = data[1];
const canals = [];
for (let i = 0; i < m; i++) canals.push(data.slice(2 + 3 * i, 5 + 3 * i));
console.log(String(countRoutes(n, canals)));
