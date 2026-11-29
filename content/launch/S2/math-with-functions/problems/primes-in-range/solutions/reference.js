const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// True if n is prime. Checks divisors only while i * i <= n.
function isPrime(n) {
  if (n < 2) return false; // 1 is not prime
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}

// Both ends are included: the loop goes up to r itself.
function countPrimes(l, r) {
  let count = 0;
  for (let k = l; k <= r; k++) {
    if (isPrime(k)) count++;
  }
  return count;
}

const l = Number(data[0]), r = Number(data[1]);
process.stdout.write(String(countPrimes(l, r)) + "\n");
