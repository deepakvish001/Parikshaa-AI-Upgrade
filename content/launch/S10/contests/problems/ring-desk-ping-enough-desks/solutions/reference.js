const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function primesOf(n) {
  const found = [];
  for (let d = 2; d * d <= n; d += d === 2 ? 1 : 2) {
    if (n % d === 0) {
      found.push(d);
      while (n % d === 0) n /= d;
    }
  }
  if (n > 1) found.push(n);
  return found;
}

// n and m are numbers, K is a BigInt
function countSteps(n, K, m) {
  const primes = primesOf(n);
  const divisors = [1];
  for (const p of primes) {
    const before = divisors.length;
    for (let power = p; n % power === 0; power *= p)
      for (let i = 0; i < before; i++) divisors.push(divisors[i] * power);
  }
  const top = Math.floor(n / m);
  let total = 0n;
  for (const g of divisors) {
    if (g > top) continue;
    const rest = n / g;
    const terms = [1];
    for (const p of primes) {
      if (rest % p !== 0) continue;
      const before = terms.length;
      for (let i = 0; i < before; i++) terms.push(-terms[i] * p);
    }
    const upto = K / BigInt(g);
    for (const e of terms) total += upto / BigInt(e);
  }
  return total;
}

const t = Number(data[0]);
const out = [];
for (let i = 0; i < t; i++) {
  out.push(String(countSteps(Number(data[1 + 3 * i]), BigInt(data[2 + 3 * i]), Number(data[3 + 3 * i]))));
}
console.log(out.join("\n"));
