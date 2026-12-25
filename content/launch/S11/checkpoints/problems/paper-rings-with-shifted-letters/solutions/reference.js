const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// The number of different messages modulo 1000000007.
function ringCount(n, k) {
  const MOD = 1000000007n;
  const power = (b, e) => {
    let r = 1n;
    for (let x = BigInt(b) % MOD, y = e; y > 0; y = Math.floor(y / 2), x = (x * x) % MOD) if (y % 2) r = (r * x) % MOD;
    return r;
  };
  const common = (a, b) => (b === 0 ? a : common(b, a % b));
  const lengths = [[1, 1]]; // [divisor L of n, phi(L)]
  let left = n;
  for (let p = 2; left > 1; p++) {
    if (p * p > left) p = left;
    if (left % p) continue;
    const old = lengths.length;
    let step = 1;
    while (left % p === 0) {
      left /= p;
      step *= p;
      for (let i = 0; i < old; i++) lengths.push([lengths[i][0] * step, lengths[i][1] * (step / p) * (p - 1)]);
    }
  }
  let total = 0n;
  for (const [length, phi] of lengths) total = (total + BigInt(phi) * BigInt(common(length, k)) * power(k, n / length)) % MOD;
  return Number((total * power(Number((BigInt(n) * BigInt(k)) % MOD), Number(MOD) - 2)) % MOD);
}

for (let i = 0; i < data[0]; i++) console.log(String(ringCount(data[1 + 2 * i], data[2 + 2 * i])));
