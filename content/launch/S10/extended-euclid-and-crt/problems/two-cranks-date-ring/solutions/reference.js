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
// a, b and d are BigInt. Return the least max(|x|, |y|) with a*x + b*y == d, or -1n.
function leastMinutes(a, b, d) {
  const g = gcdOf(a, b);
  if (d % g) return -1n;
  a /= g;
  b /= g;
  d /= g;
  const x0 = ((d % b) * modinv(a, b)) % b;
  const y0 = (d - a * x0) / b;
  let near = (y0 - x0) / (a + b);
  if ((y0 - x0) % (a + b) < 0n) near--;
  let best = -1n;
  for (let k = near; k <= near + 1n; k++) {
    let u = x0 + k * b, v = y0 - k * a;
    if (u < 0n) u = -u;
    if (v < 0n) v = -v;
    const cost = u > v ? u : v;
    if (best < 0n || cost < best) best = cost;
  }
  return best;
}

const out = [];
for (let i = 0; i < Number(data[0]); i++) {
  out.push(String(leastMinutes(BigInt(data[3 * i + 1]), BigInt(data[3 * i + 2]), BigInt(data[3 * i + 3]))));
}
console.log(out.join("\n"));
