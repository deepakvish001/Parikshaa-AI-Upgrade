const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return true if n is prime. Remember: 1 is not prime.
function isPrime(n) {
  // TODO: your code here
  return false;
}

// Return true if n and n + 2 are both prime. Tip: use isPrime twice.
function isTwinStart(n) {
  // TODO: your code here
  return false;
}

const t = Number(data[0]);
const out = [];
for (let k = 1; k <= t; k++) {
  out.push(isTwinStart(Number(data[k])) ? "YES" : "NO");
}
process.stdout.write(out.join("\n") + "\n");
