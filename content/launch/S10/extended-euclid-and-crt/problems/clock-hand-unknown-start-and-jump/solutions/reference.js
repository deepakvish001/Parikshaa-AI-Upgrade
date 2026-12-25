const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function hcf(a, b) {
  while (b) [a, b] = [b, a % b];
  return a;
}

function inverse(a, m) {
  let r0 = m, r1 = a % m, t0 = 0n, t1 = 1n;
  while (r1) {
    const q = r0 / r1;
    [r0, r1] = [r1, r0 - q * r1];
    [t0, t1] = [t1, t0 - q * t1];
  }
  return t0 < 0n ? t0 + m : t0;
}

// after k[i] ticks the hand is on v[i]. All values are BigInt. Return [pairs, smallest s] or [0n, -1n].
function settings(m, k, v) {
  let x = 0n, L = 1n;
  for (let i = 0; i < k.length; i++) {
    const d = ((k[i] - k[0]) % m + m) % m;
    const e = (v[i] - v[0] + m) % m;
    const g = hcf(d, m);
    if (e % g !== 0n) return [0n, -1n];
    const q = m / g;
    const want = ((e / g) * inverse(d / g, q)) % q;
    const common = hcf(L, q);
    if ((want - x) % common !== 0n) return [0n, -1n];
    const step = q / common;
    let diff = ((want - x) / common) % step;
    if (diff < 0n) diff += step;
    x += L * ((diff * inverse(L / common, step)) % step);
    L *= step;
  }
  const start = ((v[0] - x * k[0]) % m + m) % m;
  return [m / L, start % hcf(L * k[0], m)];
}

const m = BigInt(data[0]);
const k = [], v = [];
for (let i = 2; i < data.length; i += 2) {
  k.push(BigInt(data[i]));
  v.push(BigInt(data[i + 1]));
}
console.log(settings(m, k, v).join(" "));
