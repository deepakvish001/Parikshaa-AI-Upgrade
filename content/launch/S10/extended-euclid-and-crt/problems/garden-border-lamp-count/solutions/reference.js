const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function gcdOf(a, b) {
  while (b) [a, b] = [b, a % b];
  return a;
}

function modinv(a, m) {
  let r0 = a % m, r1 = m, s0 = 1n, s1 = 0n;
  while (r1) {
    const q = r0 / r1;
    [r0, r1] = [r1, r0 - q * r1];
    [s0, s1] = [s1, s0 - q * s1];
  }
  return ((s0 % m) + m) % m;
}
// All values are BigInt. Count x, y >= 0 with a*x + b*y == c and (x + y) % m == r.
function borderWays(a, b, c, m, r) {
  const g = gcdOf(a, b);
  if (c % g) return 0n;
  a /= g;
  b /= g;
  c /= g;
  const x0 = ((c % b) * modinv(a, b)) % b;
  if (a * x0 > c) return 0n;
  const y0 = (c - a * x0) / b;
  const last = y0 / a;
  const d = (((b - a) % m) + m) % m;
  const need = (((r - ((x0 + y0) % m)) % m) + m) % m;
  const h = gcdOf(d, m);
  if (need % h) return 0n;
  const period = m / h;
  const k0 = ((need / h) * modinv(d / h, period)) % period;
  if (k0 > last) return 0n;
  return (last - k0) / period + 1n;
}

const out = [];
for (let i = 0; i < Number(data[0]); i++) {
  out.push(String(borderWays(...data.slice(5 * i + 1, 5 * i + 6).map((x) => BigInt(x)))));
}
console.log(out.join("\n"));
