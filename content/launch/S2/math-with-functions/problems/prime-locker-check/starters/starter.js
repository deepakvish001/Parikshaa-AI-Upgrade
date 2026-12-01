const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return true if n is prime, else false.
// Tip: try i = 2, 3, 4, ... while i * i <= n.
function isPrime(n) {
  // TODO: your code here
  return false;
}

const t = Number(data[0]);
const out = [];
for (let k = 1; k <= t; k++) {
  const n = Number(data[k]);
  out.push(isPrime(n) ? "YES" : "NO");
}
process.stdout.write(out.join("\n") + "\n");
