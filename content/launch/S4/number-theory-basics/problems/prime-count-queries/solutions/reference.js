const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const q = Number(data[0]);
const ns = new Array(q);
let m = 1;
for (let i = 0; i < q; i++) {
  ns[i] = Number(data[1 + i]);
  if (ns[i] > m) m = ns[i];
}
// isPrime[x] is 1 when x is prime. 0 and 1 are not prime.
const isPrime = new Uint8Array(m + 1).fill(1);
isPrime[0] = 0;
isPrime[1] = 0;
for (let p = 2; p * p <= m; p++) {
  if (isPrime[p]) {
    // Start at p * p: the smaller multiples were crossed by smaller primes.
    for (let j = p * p; j <= m; j += p) isPrime[j] = 0;
  }
}
// cnt[x] = how many primes are in 1..x.
const cnt = new Int32Array(m + 1);
for (let x = 1; x <= m; x++) cnt[x] = cnt[x - 1] + isPrime[x];
const out = new Array(q);
for (let i = 0; i < q; i++) out[i] = cnt[ns[i]];
process.stdout.write(out.join("\n") + "\n");
