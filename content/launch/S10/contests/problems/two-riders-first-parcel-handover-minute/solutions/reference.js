const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function gcdOf(a, b) {
  while (b) [a, b] = [b, a % b];
  return a;
}

function inverseOf(a, m) {
  let old = a % m, cur = m, x = 1, y = 0;
  while (cur) {
    const q = Math.floor(old / cur);
    [old, cur] = [cur, old - q * cur];
    [x, y] = [y, x - q * y];
  }
  return ((x % m) + m) % m;
}

// Return the earliest handover minute, or -1. The answer can pass 2^53, so return a BigInt or -1.
function firstHandover(s, a, t, b, d) {
  const g = gcdOf(a, b), step = b / g;
  const inv = BigInt(step > 1 ? inverseOf(a / g, step) : 0);
  const bigStep = BigInt(step);
  let best = -1;
  for (let diff = -d + ((((s - t + d) % g) + g) % g); diff <= d; diff += g) {
    const need = t + diff - s;
    const rest = (((need / g) % step) + step) % step;
    let i = Number((BigInt(rest) * inv) % bigStep);
    const low = need > 0 ? Math.ceil(need / a) : 0;
    if (i < low) i += Math.ceil((low - i) / step) * step;
    let later = BigInt(s) + BigInt(i) * BigInt(a);
    if (diff < 0) later -= BigInt(diff);
    if (best === -1 || later < best) best = later;
  }
  return best;
}

const out = [];
for (let c = 0; c < data[0]; c++) {
  const [s, a, t, b, d] = data.slice(1 + 5 * c, 6 + 5 * c);
  out.push(String(firstHandover(s, a, t, b, d)));
}
console.log(out.join("\n"));
