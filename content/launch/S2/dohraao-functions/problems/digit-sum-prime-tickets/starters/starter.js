const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the sum of the digits of n. n is a BigInt (it can be up to 10^18),
// so use 10n: n % 10n is the last digit, n /= 10n drops it.
function digitSum(n) {
  // TODO: your code here
  return 0;
}

// Return true if x is prime. Remember: 0 and 1 are not prime.
function isPrime(x) {
  // TODO: your code here
  return false;
}

const t = Number(data[0]);
const out = [];
for (let k = 1; k <= t; k++) {
  const n = BigInt(data[k]);
  const s = digitSum(n);
  out.push(isPrime(s) ? "LUCKY" : "PLAIN");
}
process.stdout.write(out.join("\n") + "\n");
