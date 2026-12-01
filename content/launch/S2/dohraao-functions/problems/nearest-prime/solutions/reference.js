const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// 0, 1 and negative numbers are not prime. 2 is the only even prime.
// After that only odd i can divide an odd n, and we stop when i * i > n.
function isPrime(n) {
  if (n < 2) return false;
  if (n % 2 === 0) return n === 2;
  for (let i = 3; i * i <= n; i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

// If n is prime, n is the answer. Otherwise grow the distance d = 1, 2, ...
// and at each d look below first, then above: the first prime we meet is
// the closest, and on a tie the smaller one wins.
function nearestPrime(n) {
  if (isPrime(n)) return n;
  for (let d = 1; ; d++) {
    if (isPrime(n - d)) return n - d;
    if (isPrime(n + d)) return n + d;
  }
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const n = Number(data[1 + k]);
  out.push(String(nearestPrime(n)));
}
process.stdout.write(out.join("\n") + "\n");
