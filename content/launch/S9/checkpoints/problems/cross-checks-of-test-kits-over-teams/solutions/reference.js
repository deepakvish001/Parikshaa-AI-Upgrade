const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const MOD = 1000000007n;

function totalChecks(n, k) {
  const m = 1000000007;
  const fact = [1n];
  for (let i = 1; i <= n; i++) fact.push((fact[i - 1] * BigInt(i)) % MOD);
  let base = fact[n];
  let e = MOD - 2n;
  let result = 1n;
  while (e > 0n) {
    if (e & 1n) result = (result * base) % MOD;
    base = (base * base) % MOD;
    e >>= 1n;
  }
  const inv = new Array(n + 1);
  inv[n] = result;
  for (let i = n; i > 0; i--) inv[i - 1] = (inv[i] * BigInt(i)) % MOD;
  const pick = new Array(n + 1).fill(0);
  for (let size = k; size <= n; size++) pick[size] = Number((((fact[size] * inv[k]) % MOD) * inv[size - k]) % MOD);
  const composite = new Uint8Array(n + 1);
  const primes = [];
  for (let i = 2; i <= n; i++) {
    if (composite[i]) continue;
    primes.push(i);
    for (let j = i * i; j <= n; j += i) composite[j] = 1;
  }
  const every = pick[n];
  let total = 0;
  for (let i = 0; i < primes.length; i++) {
    const a = Math.floor(n / primes[i]);
    total = (total + every - pick[n - a] + m) % m;
    let both = 0;
    for (let j = i + 1; j < primes.length; j++) {
      const q = primes[j];
      const b = Math.floor(n / q);
      both = (both + every - pick[n - a] - pick[n - b] + pick[n - a - b + Math.floor(a / q)] + 2 * m) % m;
    }
    total = (total + 2 * both) % m;
  }
  return total;
}

console.log(String(totalChecks(data[0], data[1])));
