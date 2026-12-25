const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;

function mul(a, b) {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}
function power(base, e) {
  let result = 1;
  for (; e > 0; e = Math.floor(e / 2), base = mul(base, base))
    if (e % 2 === 1) result = mul(result, base);
  return result;
}
function countPlacements(n, m, r) {
  const fact = new Int32Array(n + 1).fill(1);
  const inverse = new Int32Array(n + 1).fill(1);
  for (let i = 1; i <= n; i++) fact[i] = mul(fact[i - 1], i);
  inverse[n] = power(fact[n], MOD - 2);
  for (let i = n; i > 0; i--) inverse[i - 1] = mul(inverse[i], i);
  const choose = (a, b) => mul(mul(fact[a], inverse[b]), inverse[a - b]);
  const old = m - r;
  let total = 0;
  for (let j = 0; j <= old; j++) {
    const ways = mul(choose(old, j), fact[n - r - j]);
    total = (total + (j % 2 === 0 ? ways : MOD - ways)) % MOD;
  }
  return mul(total, choose(m, r));
}

console.log(countPlacements(data[0], data[1], data[2]));
