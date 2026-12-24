const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function joinTables(n, a, b) {
  const c = new Float64Array(n * n).fill(Infinity);
  for (let i = 0; i < n; i++)
    for (let k = 0; k < n; k++) {
      const x = a[i * n + k];
      for (let j = 0; j < n; j++) if (x + b[k * n + j] < c[i * n + j]) c[i * n + j] = x + b[k * n + j];
    }
  return c;
}

function shortestRing(n, trades) {
  const one = new Float64Array(n * n).fill(Infinity);
  let current = new Float64Array(n * n).fill(Infinity);
  for (let i = 0; i < n; i++) one[i * n + i] = current[i * n + i] = 0;
  for (const [u, v, w] of trades) {
    const at = (u - 1) * n + v - 1;
    one[at] = Math.min(one[at], w);
  }
  const powers = [one];
  while (1 << powers.length <= n) powers.push(joinTables(n, powers[powers.length - 1], powers[powers.length - 1]));
  let used = 0;
  for (let bit = powers.length - 1; bit >= 0; bit--) {
    const candidate = joinTables(n, current, powers[bit]);
    let earns = false;
    for (let i = 0; i < n; i++) if (candidate[i * n + i] < 0) earns = true;
    if (!earns) {
      current = candidate;
      used += 1 << bit;
    }
  }
  return used < n ? used + 1 : -1;
}

const n = data[0], m = data[1];
const trades = [];
for (let i = 0; i < m; i++) trades.push(data.slice(2 + 3 * i, 5 + 3 * i));
console.log(shortestRing(n, trades));
