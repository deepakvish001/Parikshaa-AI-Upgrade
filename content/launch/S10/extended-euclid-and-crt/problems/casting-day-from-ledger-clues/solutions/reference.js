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

// clue i: the day leaves remainder r[i] when divided by p[i]. All values are BigInt. Return [first, second].
function castingDay(N, p, r) {
  let rem = 0n, mod = 1n, day = 0n, only = 0;
  for (let k = 1; k <= p.length; k++) {
    const q = p[k - 1], s = r[k - 1];
    if (only) {
      if (day % q !== s) return [-1, k];
      continue;
    }
    const g = hcf(mod, q);
    if ((s - rem) % g !== 0n) return [-1, k];
    const step = q / g;
    let d = ((s - rem) / g) % step;
    if (d < 0n) d += step;
    const t = (d * inverse(mod / g, step)) % step;
    const x = rem + mod * t;
    if (mod * step > N) {
      if (x < 1n || x > N) return [-1, k];
      day = x;
      only = k;
      continue;
    }
    rem = x;
    mod *= step;
    const left = rem ? (N - rem) / mod + 1n : N / mod;
    if (left === 1n) {
      day = rem || mod;
      only = k;
    }
  }
  if (only) return [only, day];
  return [0, rem ? (N - rem) / mod + 1n : N / mod];
}

const N = BigInt(data[0]);
const p = [], r = [];
for (let i = 2; i < data.length; i += 2) {
  p.push(BigInt(data[i]));
  r.push(BigInt(data[i + 1]));
}
console.log(castingDay(N, p, r).join(" "));
