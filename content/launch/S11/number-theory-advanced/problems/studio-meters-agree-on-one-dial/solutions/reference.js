const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// meters holds [k, v]: x^k mod p must be v. Return the smallest x, or -1.
function smallestDial(p, meters) {
  const mul = (a, b) => (((a * (b >>> 16)) % p) * 65536 + a * (b & 65535)) % p;
  const power = (b, e) => {
    let r = 1 % p;
    for (; e > 0; e >>= 1, b = mul(b, b)) if (e & 1) r = mul(r, b);
    return r;
  };
  let g = p - 1;
  let c = 1;
  for (let [k, v] of meters) {
    while (k) {
      const left = mul(c, power(power(v, Math.floor(g / k)), p - 2));
      const nk = g % k;
      g = k;
      c = v;
      k = nk;
      v = left;
    }
    if (v !== 1) return -1;
  }
  if (g * g >= p - 1) {
    for (let x = 1; x < p; x++) if (power(x, g) === c) return x;
  }
  const primes = [];
  let rest = p - 1;
  for (let d = 2; d * d <= rest; d++) {
    if (rest % d === 0) {
      primes.push(d);
      while (rest % d === 0) rest /= d;
    }
  }
  if (rest > 1) primes.push(rest);
  let root = 1;
  while (primes.some((f) => power(root, (p - 1) / f) === 1)) root++;
  const order = (p - 1) / g;
  const base = power(root, g);
  const m = Math.floor(Math.sqrt(order)) + 1;
  const table = new Map();
  let value = 1;
  for (let j = 0; j < m; j++) {
    if (!table.has(value)) table.set(value, j);
    value = mul(value, base);
  }
  const jump = power(value, p - 2);
  value = c;
  let i = 0;
  while (i < m && !table.has(value)) {
    value = mul(value, jump);
    i++;
  }
  let x = power(root, i * m + table.get(value));
  const turn = power(root, order);
  let best = x;
  for (let t = 0; t < g; t++) {
    if (x < best) best = x;
    x = mul(x, turn);
  }
  return best;
}

const meters = [];
for (let i = 0; i < data[1]; i++) meters.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(String(smallestDial(data[0], meters)));
