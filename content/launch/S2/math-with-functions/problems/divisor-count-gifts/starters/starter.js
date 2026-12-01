const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return how many numbers from 1 to n divide n exactly.
// Tip: divisors come in pairs (i, n / i); walk i while i * i <= n.
function countDivisors(n) {
  // TODO: your code here
  return 0;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const n = Number(data[1 + k]);
  out.push(String(countDivisors(n)));
}
process.stdout.write(out.join("\n") + "\n");
