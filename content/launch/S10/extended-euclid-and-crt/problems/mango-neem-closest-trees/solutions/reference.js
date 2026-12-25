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
// All values are BigInt. Return [d, x]: the smallest distance, then the smallest mango position with it.
function closestTrees(p, r1, q, r2) {
  const g = gcdOf(p, q);
  const e = (((r2 - r1) % g) + g) % g;
  const d = e < g - e ? e : g - e;
  const step = q / g;
  const every = p * step;
  const inv = modinv(p / g, step);
  let best = -1n;
  for (const delta of [d, -d]) {
    const want = r2 - delta - r1;
    if (want % g) continue;
    let x = r1 + p * (((((want / g) % step) + step) % step * inv) % step);
    if (x + delta < 0n) x += every;
    if (best < 0n || x < best) best = x;
  }
  return [d, best];
}

const out = [];
for (let i = 0; i < Number(data[0]); i++) {
  out.push(closestTrees(...data.slice(4 * i + 1, 4 * i + 5).map((x) => BigInt(x))).join(" "));
}
console.log(out.join("\n"));
