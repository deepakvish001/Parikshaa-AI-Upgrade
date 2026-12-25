const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;
const mul = (x, y) => (((x * (y >>> 16)) % MOD) * 65536 + x * (y & 65535)) % MOD;

function power(x, e) {
  let r = 1;
  for (; e > 0; e >>= 1, x = mul(x, x)) if (e & 1) r = mul(r, x);
  return r;
}

function countPlans(n, k, a, b) {
  const spare = n - k * (a + 1);
  if (spare < 0) return 0;
  const fact = new Array(n + 1).fill(1);
  const inv = new Array(n + 1).fill(1);
  for (let i = 1; i <= n; i++) fact[i] = mul(fact[i - 1], i);
  inv[n] = power(fact[n], MOD - 2);
  for (let i = n; i > 0; i--) inv[i - 1] = mul(inv[i], i);
  const step = b - a + 1;
  let ways = 0;
  for (let j = 0; j <= Math.min(k, Math.floor(spare / step)); j++) {
    const top = spare - j * step + k - 1;
    const term = mul(mul(mul(fact[k], inv[j]), mul(inv[k - j], fact[top])), mul(inv[k - 1], inv[top - k + 1]));
    ways = (ways + (j % 2 ? MOD - term : term)) % MOD;
  }
  return mul(mul(ways, n), power(k, MOD - 2));
}

console.log(countPlans(data[0], data[1], data[2], data[3]));
