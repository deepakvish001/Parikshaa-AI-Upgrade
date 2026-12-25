const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map((x) => BigInt(x));
const MOD = 1000000007;

function mul(x, y) {
  return (((x * (y >>> 16)) % MOD) * 65536 + x * (y & 65535)) % MOD;
}

function power(b, e) {
  let r = 1;
  while (e > 0) {
    if (e % 2 === 1) r = mul(r, b);
    b = mul(b, b);
    e = Math.floor(e / 2);
  }
  return r;
}

function countJingles(n, k, p, q) {
  const s = p + q;
  const inverse = new Int32Array(s + 2);
  inverse[1] = 1;
  for (let i = 2; i <= s + 1; i++) inverse[i] = mul(MOD - Math.floor(MOD / i), inverse[MOD % i]);
  // the exponent may pass 2^53, so reduce it (a zero base stays zero)
  const reduced = Number(n % BigInt(MOD - 1));
  let before = 0, coef = 1, total = 0;
  for (let j = 0; j <= s; j++) {
    const base = (((k - 2 * j) % MOD) + MOD) % MOD;
    if (base !== 0) total = (total + mul(coef, power(base, reduced))) % MOD;
    let after = mul((((p - q) % MOD) + MOD) % MOD, coef) - mul(s - j + 1, before);
    after = mul((after + MOD) % MOD, inverse[j + 1]);
    before = coef;
    coef = after;
  }
  return mul(total, power((MOD + 1) / 2, s));
}

console.log(countJingles(data[0], Number(data[1]), Number(data[2]), Number(data[3])));
