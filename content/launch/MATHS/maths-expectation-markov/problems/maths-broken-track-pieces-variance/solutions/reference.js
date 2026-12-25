const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p[i] is a percent, parent[i] the parent of station i (i = 2..n). Return the variance mod 998244353.
function pieceVariance(n, p, parent) {
  const M = 998244353;
  const mul = (a, b) => ((a * (b >>> 16)) % M * 65536 + a * (b & 65535)) % M;
  let inv = 1, base = 100, e = M - 2;
  while (e > 0) {
    if (e % 2 === 1) inv = mul(inv, base);
    base = mul(base, base);
    e = Math.floor(e / 2);
  }
  const q = new Array(n + 1).fill(0), near = new Array(n + 1).fill(0), square = new Array(n + 1).fill(0);
  let total = 0;
  for (let i = 1; i <= n; i++) {
    q[i] = mul(p[i], inv);
    total = (total + mul(q[i], (1 - q[i] + M) % M)) % M;
  }
  for (let v = 2; v <= n; v++) {
    const u = parent[v];
    const both = mul(q[u], q[v]);
    const own = mul(both, (1 - both + M) % M);
    const cross = mul((2 * both) % M, (2 - q[u] - q[v] + 2 * M) % M);
    total = (total + own - cross + M) % M;
    near[u] = (near[u] + q[v]) % M;
    near[v] = (near[v] + q[u]) % M;
    square[u] = (square[u] + mul(q[v], q[v])) % M;
    square[v] = (square[v] + mul(q[u], q[u])) % M;
  }
  for (let i = 1; i <= n; i++) {
    const w = mul(q[i], (1 - q[i] + M) % M);
    total = (total + mul(w, (mul(near[i], near[i]) - square[i] + M) % M)) % M;
  }
  return total;
}

const n = data[0];
const p = [0, ...data.slice(1, n + 1)];
const parent = [0, 0, ...data.slice(n + 1)];
console.log(pieceVariance(n, p, parent));
