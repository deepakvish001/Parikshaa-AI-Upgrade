const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// n goes up to 10^18, past 2^53, so n and the counts are BigInt; m <= 10^12 fits a Number.
const LIMIT = 1000000;
const composite = new Uint8Array(LIMIT + 1);
const primes = [];
for (let i = 2; i <= LIMIT; i++) {
  if (composite[i]) continue;
  primes.push(i);
  for (let j = i * i; j <= LIMIT; j += i) composite[j] = 1;
}
function powerInFactorial(n, p) {
  const bp = BigInt(p);
  let count = 0n;
  while (n > 0n) {
    n /= bp;
    count += n;
  }
  return count;
}
const q = Number(data[0]);
const out = [];
for (let j = 0; j < q; j++) {
  const n = BigInt(data[1 + 2 * j]);
  let x = Number(data[2 + 2 * j]);
  const factors = [];
  for (const p of primes) {
    if (p * p > x) break;
    if (x % p === 0) {
      let e = 0;
      while (x % p === 0) {
        x /= p;
        e++;
      }
      factors.push([p, e]);
    }
  }
  if (x > 1) factors.push([x, 1]);
  let best = -1n;
  for (const [p, e] of factors) {
    const c = powerInFactorial(n, p) / BigInt(e);
    if (best === -1n || c < best) best = c;
  }
  out.push(best.toString());
}
process.stdout.write(out.join("\n") + "\n");
