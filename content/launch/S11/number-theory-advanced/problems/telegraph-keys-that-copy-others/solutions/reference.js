const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function power(b, e, p) {
  let r = 1n;
  let x = BigInt(b);
  const m = BigInt(p);
  for (; e > 0; e = Math.floor(e / 2)) {
    if (e % 2 === 1) r = (r * x) % m;
    x = (x * x) % m;
  }
  return Number(r);
}

// Return the number of ordered pairs (i, j), i != j, where key i can copy key j.
function countCopies(p, keys) {
  const primes = [];
  let rest = p - 1;
  for (let q = 2; q * q <= rest; q++) {
    if (rest % q !== 0) continue;
    primes.push(q);
    while (rest % q === 0) rest /= q;
  }
  if (rest > 1) primes.push(rest);
  const mul = (a, b) => (((a * (b >>> 16)) % p) * 65536 + a * (b & 65535)) % p;
  const fast = (b, e) => {
    let r = 1;
    for (; e > 0; e >>>= 1) {
      if (e & 1) r = mul(r, b);
      b = mul(b, b);
    }
    return r;
  };
  const howMany = new Map();
  for (const key of keys) {
    let order = p - 1;
    for (const q of primes) while (order % q === 0 && fast(key, order / q) === 1) order /= q;
    howMany.set(order, (howMany.get(order) || 0) + 1);
  }
  let total = 0;
  for (const [big, many] of howMany) {
    let inside = 0;
    for (const [small, few] of howMany) if (big % small === 0) inside += few;
    total += many * inside;
  }
  return total - keys.length;
}

const p = data[0];
const keys = data.slice(2, 2 + data[1]);
console.log(String(countCopies(p, keys)));
