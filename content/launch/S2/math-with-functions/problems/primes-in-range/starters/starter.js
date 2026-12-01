const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return true if n is prime. Remember: 1 is not prime.
function isPrime(n) {
  // TODO: your code here
  return false;
}

// Return how many numbers from l to r (both included) are prime. Use isPrime.
function countPrimes(l, r) {
  // TODO: your code here
  return 0;
}

const l = Number(data[0]), r = Number(data[1]);
process.stdout.write(String(countPrimes(l, r)) + "\n");
