const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return how many k in 1..n have gcd(k, n) == 1.
// Tip: find the distinct primes of n with a p * p <= m loop.
function countCoprime(n) {
  // TODO: your code here
  return 0;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const n = Number(data[1 + k]);
  out.push(String(countCoprime(n)));
}
process.stdout.write(out.join("\n") + "\n");
