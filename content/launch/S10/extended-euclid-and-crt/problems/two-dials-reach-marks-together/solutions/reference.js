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

function oneDial(m, a, diff) {
  const g = gcdOf(a, m);
  if (diff % g) return null;
  const period = m / g;
  return [((diff / g) * modinv(a / g, period)) % period, period];
}
// All values are BigInt. Return the first tick k >= 0 with both hands on their marks, or -1n.
function firstTick(m, a, s, u, n, b, t, v) {
  const left = oneDial(m, a, (u - s + m) % m);
  if (left === null) return -1n;
  const right = oneDial(n, b, (v - t + n) % n);
  if (right === null) return -1n;
  const [r1, m1] = left;
  const [r2, m2] = right;
  const g = gcdOf(m1, m2);
  if ((r2 - r1) % g) return -1n;
  const step = m2 / g;
  const k = (((((r2 - r1) / g) % step) + step) % step * modinv(m1 / g, step)) % step;
  return r1 + m1 * k;
}

const out = [];
for (let i = 0; i < Number(data[0]); i++) {
  out.push(String(firstTick(...data.slice(8 * i + 1, 8 * i + 9).map((x) => BigInt(x)))));
}
console.log(out.join("\n"));
