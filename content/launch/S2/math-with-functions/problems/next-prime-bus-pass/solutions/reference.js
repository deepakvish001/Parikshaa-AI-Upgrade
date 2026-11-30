const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// 0 and 1 are not prime. Otherwise try divisors only while i * i <= n.
function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}

// Start AT n, not after it: if n is prime, n itself is the answer.
function nextPrime(n) {
  let candidate = n;
  while (!isPrime(candidate)) candidate++;
  return candidate;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  out.push(String(nextPrime(Number(data[1 + k]))));
}
process.stdout.write(out.join("\n") + "\n");
