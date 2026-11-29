const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the sum of the divisors of n that are smaller than n.
// Tip: walk the pairs (i, n / i) while i * i <= n; remember n = 1.
function properDivisorSum(n) {
  // TODO: your code here
  return 0;
}

// Return "PERFECT", "ABUNDANT" or "DEFICIENT" by comparing properDivisorSum(n) with n.
function classify(n) {
  // TODO: your code here
  return "";
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  out.push(classify(Number(data[1 + k])));
}
process.stdout.write(out.join("\n") + "\n");
