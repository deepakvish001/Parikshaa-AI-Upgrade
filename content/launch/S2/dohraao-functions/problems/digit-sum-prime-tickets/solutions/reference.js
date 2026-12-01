const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Add the last digit, then drop it, until no digits are left.
// n can be up to 10^18, past the exact range of a JS number, so n is a BigInt.
function digitSum(n) {
  let total = 0;
  while (n > 0n) {
    total += Number(n % 10n);
    n /= 10n;
  }
  return total;
}

// 0 and 1 are not prime. Then try every d with d * d <= x.
function isPrime(x) {
  if (x < 2) return false;
  for (let d = 2; d * d <= x; d++) {
    if (x % d === 0) return false;
  }
  return true;
}

const t = Number(data[0]);
const out = [];
for (let k = 1; k <= t; k++) {
  const n = BigInt(data[k]);
  const s = digitSum(n);
  out.push(isPrime(s) ? "LUCKY" : "PLAIN");
}
process.stdout.write(out.join("\n") + "\n");
