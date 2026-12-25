const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 998244353;

function mul(x, y) {
  return (((x * (y >>> 15)) % MOD) * 32768 + x * (y & 32767)) % MOD;
}

function power(x, e) {
  let r = 1;
  for (; e > 0; e = Math.floor(e / 2), x = mul(x, x)) if (e % 2) r = mul(r, x);
  return r;
}

// Return the number of designs modulo 998244353.
function countBangles(n, m, a, b) {
  const fact = new Int32Array(n + 1);
  const inverse = new Int32Array(n + 1);
  fact[0] = 1;
  for (let i = 1; i <= n; i++) fact[i] = mul(fact[i - 1], i);
  inverse[n] = power(fact[n], MOD - 2);
  for (let i = n; i > 0; i--) inverse[i - 1] = mul(inverse[i], i);
  const choose = (x, y) => mul(mul(fact[x], inverse[y]), inverse[x - y]);
  let total = 0;
  const width = b - a + 1;
  for (let d = 1; d <= m; d++) {
    if (m % d || n % d) continue;
    const parts = m / d;
    const spare = n / d - parts - parts * a;
    if (spare < 0) continue;
    let phi = d;
    let rest = d;
    for (let p = 2; p * p <= rest; p++) {
      if (rest % p === 0) {
        phi -= phi / p;
        while (rest % p === 0) rest /= p;
      }
    }
    if (rest > 1) phi -= phi / rest;
    let ways = 0;
    for (let j = 0; j <= parts && j * width <= spare; j++) {
      const term = mul(choose(parts, j), choose(spare - j * width + parts - 1, parts - 1));
      ways = (ways + (j & 1 ? MOD - term : term)) % MOD;
    }
    total = (total + mul(phi, ways)) % MOD;
  }
  return mul(total, power(m, MOD - 2));
}

function main() {
  console.log(String(countBangles(data[0], data[1], data[2], data[3])));
}
main();
