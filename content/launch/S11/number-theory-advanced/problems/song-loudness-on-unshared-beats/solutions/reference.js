const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 998244353;
const mul = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;

function power(b, e) {
  let r = 1;
  for (b %= MOD; e > 0; e >>= 1, b = mul(b, b)) if (e & 1) r = mul(r, b);
  return r;
}

// Return the sum of i^k over 1 <= i <= n with gcd(i, m) = 1, modulo 998244353. n is a BigInt.
function totalLoudness(n, m, k) {
  const top = k + 1;
  const value = [0];
  for (let i = 1; i <= top; i++) value.push((value[i - 1] + power(i, k)) % MOD);
  let fact = 1;
  for (let i = 2; i <= top; i++) fact = mul(fact, i);
  const inverse = new Array(top + 1);
  inverse[top] = power(fact, MOD - 2);
  for (let i = top; i > 0; i--) inverse[i - 1] = mul(inverse[i], i);
  const weight = value.map((v, i) => {
    const w = mul(mul(v, inverse[i]), inverse[top - i]);
    return (top - i) % 2 ? (MOD - w) % MOD : w;
  });
  const after = new Array(top + 2).fill(1);
  const powerSum = (x) => {
    for (let i = top; i >= 0; i--) after[i] = mul(after[i + 1], (x - i + MOD) % MOD);
    let before = 1;
    let result = 0;
    for (let i = 0; i <= top; i++) {
      result = (result + mul(mul(weight[i], before), after[i + 1])) % MOD;
      before = mul(before, (x - i + MOD) % MOD);
    }
    return result;
  };
  const terms = [[1, 1]];
  let rest = m;
  for (let p = 2; rest > 1; p++) {
    if (p * p > rest) p = rest;
    if (rest % p) continue;
    while (rest % p === 0) rest /= p;
    for (let i = 0, old = terms.length; i < old; i++) terms.push([terms[i][0] * p, -terms[i][1]]);
  }
  let total = 0;
  for (const [d, sign] of terms) {
    const part = mul(power(d, k), powerSum(Number((n / BigInt(d)) % BigInt(MOD))));
    total = (total + sign * part + MOD) % MOD;
  }
  return total;
}

console.log(String(totalLoudness(BigInt(data[0]), Number(data[1]), Number(data[2]))));
