const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return true if n is prime, else false. Remember: 0 and 1 are not prime.
function isPrime(n) {
  // TODO: your code here
  return false;
}

// Return how many numbers from 1 to n have exactly 3 divisors.
function countThreeDivisors(n) {
  // TODO: your code here
  return 0;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  out.push(String(countThreeDivisors(Number(data[1 + k]))));
}
process.stdout.write(out.join("\n") + "\n");
