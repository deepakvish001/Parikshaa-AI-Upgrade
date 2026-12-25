const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;

// a, b below MOD: the quotient from floating point, the remainder from exact 32-bit products
function mul(a, b) {
  const q = Math.floor((a * b) / MOD);
  let r = (Math.imul(a, b) - Math.imul(q, MOD)) | 0;
  if (r < 0) r += MOD;
  if (r >= MOD) r -= MOD;
  return r;
}
function countRoutes(n, m, t, pots) {
  const k = pots.length;
  const top = Math.max(n + m, k);
  const fact = new Int32Array(top + 1).fill(1);
  const inverse = new Int32Array(top + 1).fill(1);
  for (let i = 1; i <= top; i++) fact[i] = mul(fact[i - 1], i);
  let result = 1;
  let base = fact[top];
  for (let e = MOD - 2; e > 0; e = Math.floor(e / 2), base = mul(base, base))
    if (e % 2 === 1) result = mul(result, base);
  inverse[top] = result;
  for (let i = top; i > 0; i--) inverse[i - 1] = mul(inverse[i], i);
  const choose = (a, b) => mul(mul(fact[a], inverse[b]), inverse[a - b]);
  const spots = pots.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const link = new Int32Array(k * k);
  for (let i = 0; i < k; i++) {
    const [x, y] = spots[i];
    for (let j = 0; j < i; j++) {
      const [px, py] = spots[j];
      if (py <= y) link[i * k + j] = choose(x - px + y - py, x - px);
    }
  }
  const after = spots.map(([x, y]) => choose(n - x + m - y, n - x));
  const chain = Int32Array.from(spots, ([x, y]) => choose(x + y, x));
  const sums = [choose(n + m, n)];
  for (let size = 1; size <= k; size++) {
    let sum = 0;
    for (let i = 0; i < k; i++) sum = (sum + mul(chain[i], after[i])) % MOD;
    sums.push(sum);
    for (let i = k - 1; i >= 0; i--) {
      let value = 0;
      for (let j = size - 1; j < i; j++) {
        const w = link[i * k + j];
        if (w === 0 || chain[j] === 0) continue;
        value = (value + mul(chain[j], w)) % MOD;
      }
      chain[i] = value;
    }
  }
  let total = 0;
  for (let j = t; j <= k; j++) {
    const term = mul(choose(j, t), sums[j]);
    total = (total + ((j - t) % 2 === 0 ? term : MOD - term)) % MOD;
  }
  return total;
}

const [n, m, k, t] = data;
const pots = [];
for (let i = 0; i < k; i++) pots.push([data[4 + 2 * i], data[5 + 2 * i]]);
console.log(countRoutes(n, m, t, pots));
