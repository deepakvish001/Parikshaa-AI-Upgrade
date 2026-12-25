const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a * b % m without losing digits, for a, b < m <= 1e9
function mul(a, b, m) {
  return (((a * (b >>> 16)) % m) * 65536 + a * (b & 65535)) % m;
}

function power(b, e, m) {
  let r = 1;
  while (e > 0) {
    if (e % 2 === 1) r = mul(r, b, m);
    b = mul(b, b, m);
    e = Math.floor(e / 2);
  }
  return r;
}

function common(a, b) {
  while (b !== 0) [a, b] = [b, a % b];
  return a;
}

// rules[i] is the number of day i+1. Return the number of groups after each day.
function groupCounts(p, k, rules) {
  let m = 1;
  for (let i = 0; i < k; i++) m *= p;
  const phi = (m / p) * (p - 1);
  const primes = [];
  let rest = phi;
  for (let d = 2; d * d <= rest; d++) {
    if (rest % d === 0) {
      primes.push(d);
      while (rest % d === 0) rest /= d;
    }
  }
  if (rest > 1) primes.push(rest);

  let L = 1;
  let groups = m;
  const answers = [];
  for (const a of rules) {
    if (power(a, L, m) !== 1) {
      let order = phi;
      for (const q of primes) while (order % q === 0 && power(a, order / q, m) === 1) order /= q;
      L = (L / common(L, order)) * order;

      groups = 1;
      let pj = 1;
      for (let j = 1; j <= k; j++) {
        pj *= p;
        const image = L / common(L, m / pj);
        groups += (pj - pj / p) / image;
      }
    }
    answers.push(groups);
  }
  return answers;
}

const [p, k] = data;
console.log(groupCounts(p, k, data.slice(3)).join(" "));
