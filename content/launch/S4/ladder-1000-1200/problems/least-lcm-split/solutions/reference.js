const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
// Primes up to 31623 (31623^2 > 10^9) with a sieve.
const LIM = 31623;
const composite = new Uint8Array(LIM + 1);
const primes = [];
for (let i = 2; i <= LIM; i++) {
  if (composite[i]) continue;
  primes.push(i);
  for (let j = i * i; j <= LIM; j += i) composite[j] = 1;
}
const t = Number(data[0]);
const out = [];
for (let c = 0; c < t; c++) {
  const n = Number(data[1 + c]);
  let p = n; // smallest prime factor of n
  for (const q of primes) {
    if (q * q > n) break;
    if (n % q === 0) {
      p = q;
      break;
    }
  }
  const a = n / p, b = n - a; // a divides b, so the first common beat is b
  out.push(b + " " + a + " " + b);
}
process.stdout.write(out.join("\n") + "\n");
