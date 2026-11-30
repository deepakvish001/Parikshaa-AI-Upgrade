const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Start with all n numbers. For every distinct prime p of n, remove the
// multiples of p: result = result / p * (p - 1). Each prime is used once.
// n is at most 10^10, far below 2^53, so plain numbers stay exact.
function countCoprime(n) {
  let result = n;
  let m = n;
  for (let p = 2; p * p <= m; p++) {
    if (m % p === 0) {
      while (m % p === 0) m /= p;
      result = (result / p) * (p - 1);
    }
  }
  if (m > 1) {
    // One prime bigger than the square root of what is left.
    result = (result / m) * (m - 1);
  }
  return result;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const n = Number(data[1 + k]);
  out.push(String(countCoprime(n)));
}
process.stdout.write(out.join("\n") + "\n");
