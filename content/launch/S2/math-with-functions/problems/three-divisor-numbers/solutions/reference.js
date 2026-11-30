const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// 0 and 1 are not prime. Otherwise try divisors only while i * i <= n.
function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}

// Exactly 3 divisors means p * p for a prime p: count primes p with p * p <= n.
// n is at most 10^10, far below 2^53, so a Number is exact here.
function countThreeDivisors(n) {
  let count = 0;
  for (let p = 2; p * p <= n; p++) {
    if (isPrime(p)) count++;
  }
  return count;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  out.push(String(countThreeDivisors(Number(data[1 + k]))));
}
process.stdout.write(out.join("\n") + "\n");
