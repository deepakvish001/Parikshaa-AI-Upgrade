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

function floorDiv(x, y) {
  return x / y - (x % y < 0n ? 1n : 0n);
}
// All values are BigInt. Count t in [lo, hi] with t % p == a that has a small strike within w minutes.
function heardTogether(p, a, q, b, w, lo, hi) {
  if (2n * w + 1n >= q) return floorDiv(hi - a, p) - floorDiv(lo - 1n - a, p);
  const g = gcdOf(p, q);
  const step = q / g;
  const every = p * step;
  const inv = modinv(p / g, step);
  let total = 0n;
  for (let e = -w; e <= w; e++) {
    const diff = b + e - a;
    if (diff % g) continue;
    const k = (((((diff / g) % step) + step) % step) * inv) % step;
    const first = a + p * k;
    total += floorDiv(hi - first, every) - floorDiv(lo - 1n - first, every);
  }
  return total;
}

const out = [];
for (let i = 0; i < Number(data[0]); i++) {
  out.push(String(heardTogether(...data.slice(7 * i + 1, 7 * i + 8).map((x) => BigInt(x)))));
}
console.log(out.join("\n"));
