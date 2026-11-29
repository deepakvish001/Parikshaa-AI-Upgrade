const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// How many i in 1..n have gcd(i, n) == 1: result / p * (p - 1) for every distinct prime p.
function countCoprime(n) {
  let result = n;
  let m = n;
  for (let p = 2; p * p <= m; p++) {
    if (m % p === 0) {
      while (m % p === 0) m /= p;
      result = (result / p) * (p - 1);
    }
  }
  if (m > 1) result = (result / m) * (m - 1);
  return result;
}

// Fix the bigger number j. Its partners are the i < j with gcd(i, j) == 1,
// and for j >= 2 that is exactly countCoprime(j). j = 1 has no smaller partner.
function countPairs(n) {
  let total = 0;
  for (let j = 2; j <= n; j++) {
    total += countCoprime(j);
  }
  return total;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const n = Number(data[1 + k]);
  out.push(String(countPairs(n)));
}
process.stdout.write(out.join("\n") + "\n");
