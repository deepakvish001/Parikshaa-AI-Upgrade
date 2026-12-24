const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function dieselSum(n, channels) {
  const mod = 1000000007;
  const times = (a, b) => (((a * (b >>> 16)) % mod) * 65536 + a * (b & 65535)) % mod;
  const out = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of channels) out[u].push([v, w]);
  const routes = new Array(n + 1).fill(0);
  const lengths = new Array(n + 1).fill(0);
  const squares = new Array(n + 1).fill(0);
  routes[1] = 1;
  for (let u = 1; u < n; u++) {
    const c = routes[u], s = lengths[u], q = squares[u];
    for (const [v, w] of out[u]) {
      routes[v] = (routes[v] + c) % mod;
      lengths[v] = (lengths[v] + s + w * c) % mod;
      squares[v] = (squares[v] + q + 2 * w * s + times((w * w) % mod, c)) % mod;
    }
  }
  return squares[n];
}

const [n, m] = data;
const channels = [];
for (let i = 0; i < m; i++) channels.push(data.slice(2 + 3 * i, 5 + 3 * i));
console.log(dieselSum(n, channels));
