const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function primesOf(n) {
  const found = [];
  for (let d = 2; d * d <= n; d += d === 2 ? 1 : 2) {
    if (n % d) continue;
    found.push(d);
    while (n % d === 0) n /= d;
  }
  if (n > 1) found.push(n);
  return found;
}

function totient(n) {
  let result = n;
  for (const q of primesOf(n)) result -= result / q;
  return result;
}

// (x * y) % m without losing digits, for m up to 2^30
function mul(x, y, m) {
  return (((x * (y >>> 16)) % m) * 65536 + x * (y & 65535)) % m;
}

function power(b, e, m) {
  let r = 1 % m;
  b %= m;
  while (e > 0) {
    if (e % 2 === 1) r = mul(r, b, m);
    b = mul(b, b, m);
    e = Math.floor(e / 2);
  }
  return r;
}

function common(a, b) {
  while (b) [a, b] = [b, a % b];
  return a;
}

// Return [-1], or [number of full keys, first full key from x].
function rotaKey(m, x) {
  const ps = primesOf(m);
  const cyclic = m === 2 || m === 4 || (ps.length === 1 && ps[0] > 2) || (ps.length === 2 && ps[0] === 2 && m % 4 !== 0);
  if (!cyclic) return [-1];
  const n = totient(m);
  const qs = primesOf(n);
  let g = x;
  while (common(g, m) !== 1 || qs.some((q) => power(g, n / q, m) === 1)) g = g + 1 < m ? g + 1 : 1;
  return [totient(n), g];
}

const out = [];
for (let i = 0; i < data[0]; i++) out.push(rotaKey(data[2 * i + 1], data[2 * i + 2]).join(" "));
console.log(out.join("\n"));
