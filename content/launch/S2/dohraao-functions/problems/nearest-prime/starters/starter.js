const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return true if n is prime, false otherwise.
function isPrime(n) {
  // TODO: your code here
  return false;
}

// Return the prime closest to n; on a tie, the smaller one.
// Tip: try distances d = 0, 1, 2, ... and look below before above.
function nearestPrime(n) {
  // TODO: your code here
  return 0;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const n = Number(data[1 + k]);
  out.push(String(nearestPrime(n)));
}
process.stdout.write(out.join("\n") + "\n");
