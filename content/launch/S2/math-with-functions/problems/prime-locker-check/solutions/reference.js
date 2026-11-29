const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// True if n is prime. Divisors come in pairs, so we only try i while i * i <= n.
function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}

const t = Number(data[0]);
const out = [];
for (let k = 1; k <= t; k++) {
  const n = Number(data[k]);
  out.push(isPrime(n) ? "YES" : "NO");
}
process.stdout.write(out.join("\n") + "\n");
