const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function mulmod(x, y, m) {
  return (((x * Math.floor(y / 65536)) % m) * 65536 + x * (y % 65536)) % m;
}

function power(x, e, p) {
  let r = 1 % p;
  for (x %= p; e > 0; e = Math.floor(e / 2)) {
    if (e % 2) r = mulmod(r, x, p);
    x = mulmod(x, x, p);
  }
  return r;
}

function gcdOf(x, y) {
  return y === 0 ? x : gcdOf(y, x % y);
}

function inverse(x, mod) {
  let r0 = mod, r1 = x % mod, t0 = 0, t1 = 1;
  while (r1) {
    const q = Math.floor(r0 / r1);
    [r0, r1] = [r1, r0 - q * r1];
    [t0, t1] = [t1, t0 - q * t1];
  }
  return ((t0 % mod) + mod) % mod;
}

// p, a, b are numbers; k and m are BigInt. Return the codes in increasing order.
function secretCodes(p, k, m, a, b) {
  if (a === 0 || b === 0) return a === 0 && b === 0 ? [0] : [];
  const n = p - 1;
  let rest = n;
  const primes = [];
  for (let f = 2; f * f <= rest; f++) {
    if (rest % f) continue;
    primes.push(f);
    while (rest % f === 0) rest /= f;
  }
  if (rest > 1) primes.push(rest);
  let g = 1;
  while (primes.some((q) => power(g, n / q, p) === 1)) g++;
  let s = 1;
  while (s * s <= n) s++;
  const table = new Map();
  let value = 1 % p;
  for (let j = 0; j < s; j++) {
    if (!table.has(value)) table.set(value, j);
    value = mulmod(value, g, p);
  }
  const back = power(value, p - 2, p);
  let y = 0, mod = 1;
  for (const [big, stamp] of [[k, a], [m, b]]) {
    let target = stamp, u = 0;
    for (let i = 0; i <= s; i++) {
      const j = table.get(target);
      if (j !== undefined) {
        u = i * s + j;
        break;
      }
      target = mulmod(target, back, p);
    }
    const c = Number(big % BigInt(n)), d = gcdOf(c, n);
    if (u % d) return [];
    const nn = n / d;
    const part = nn > 1 ? mulmod(u / d, inverse(c / d, nn), nn) : 0;
    const common = gcdOf(mod, nn);
    if ((part - y) % common) return [];
    const step = nn / common;
    const diff = ((((part - y) / common) % step) + step) % step;
    const t = step > 1 ? mulmod(diff, inverse(mod / common, step), step) : 0;
    y += mod * t;
    mod *= step;
  }
  let x = power(g, y, p);
  const jump = power(g, mod, p);
  const codes = new Float64Array(n / mod);
  for (let i = 0; i < codes.length; i++) {
    codes[i] = x;
    x = mulmod(x, jump, p);
  }
  codes.sort();
  return Array.from(codes);
}

const codes = secretCodes(Number(data[0]), BigInt(data[1]), BigInt(data[2]), Number(data[3]), Number(data[4]));
console.log(codes.length);
if (codes.length) console.log(codes.join(" "));
