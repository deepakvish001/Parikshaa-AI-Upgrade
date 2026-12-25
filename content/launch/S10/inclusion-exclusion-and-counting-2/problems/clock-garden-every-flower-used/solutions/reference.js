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
function countGardens(n, k) {
  const inverse = new Int32Array(k + 1).fill(1);
  for (let i = 2; i <= k; i++) inverse[i] = MOD - mul(Math.floor(MOD / i), inverse[MOD % i]);
  const sign = n % 2 === 0 ? 1 : MOD - 1;
  let choose = 1;
  let total = 0;
  for (let c = 0; c <= k; c++) {
    const base = (c - 1 + MOD) % MOD;
    const ways = (power(base, n) + mul(sign, base)) % MOD;
    const term = mul(choose, ways);
    total = (total + ((k - c) % 2 === 0 ? term : MOD - term)) % MOD;
    if (c < k) choose = mul(mul(choose, k - c), inverse[c + 1]);
  }
  return total;
}

console.log(countGardens(data[0], data[1]));
