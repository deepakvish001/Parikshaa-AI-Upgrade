const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const q = Number(data[0]);
// x <= 10^12 is below 2^53, so plain numbers are exact, and so is x % p.
const xs = [];
let mx = 1;
for (let i = 0; i < q; i++) {
  xs.push(Number(data[1 + i]));
  if (xs[i] > mx) mx = xs[i];
}
// Sieve of Eratosthenes up to the square root of the largest x (at most 10^6).
let lim = Math.max(2, Math.floor(Math.sqrt(mx)));
while ((lim + 1) * (lim + 1) <= mx) lim++;
while (lim * lim > mx && lim > 2) lim--;
const composite = new Uint8Array(lim + 1);
const primes = [];
for (let i = 2; i <= lim; i++) {
  if (composite[i]) continue;
  primes.push(i);
  for (let j = i * i; j <= lim; j += i) composite[j] = 1;
}
const out = [];
for (const orig of xs) {
  let x = orig;
  const parts = [];
  let d = 1;
  for (const p of primes) {
    if (p * p > orig) break;
    if (x % p !== 0) continue;
    let e = 0;
    while (x % p === 0) {
      x /= p;
      e++;
    }
    parts.push(p + "^" + e);
    d *= e + 1;
  }
  if (x > 1) {
    // the leftover is 1 prime above sqrt(x)
    parts.push(x + "^1");
    d *= 2;
  }
  out.push([String(d)].concat(parts).join(" "));
}
process.stdout.write(out.join("\n") + "\n");
