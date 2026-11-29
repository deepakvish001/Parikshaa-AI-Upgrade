const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return how many i in 1..n have gcd(i, n) == 1.
function countCoprime(n) {
  // TODO: your code here
  return 0;
}

// Return how many pairs i < j <= n have gcd(i, j) == 1.
// Tip: fix the bigger number j and use countCoprime.
function countPairs(n) {
  // TODO: your code here
  return 0;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const n = Number(data[1 + k]);
  out.push(String(countPairs(n)));
}
process.stdout.write(out.join("\n") + "\n");
