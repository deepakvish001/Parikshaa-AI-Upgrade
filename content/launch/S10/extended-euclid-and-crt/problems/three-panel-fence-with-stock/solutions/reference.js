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
// All values are BigInt. Count x, y, z within stock with a*x + b*y + c*z == n.
function fenceWays(n, a, b, c, topX, topY, topZ) {
  const g = gcdOf(a, b);
  const a1 = a / g, b1 = b / g;
  const inv = modinv(a1, b1);
  const last = n / c < topZ ? n / c : topZ;
  let total = 0n;
  for (let z = 0n; z <= last; z++) {
    let rest = n - c * z;
    if (rest % g) continue;
    rest /= g;
    const need = rest - b1 * topY;
    const lo = need > 0n ? (need + a1 - 1n) / a1 : 0n;
    const hi = rest / a1 < topX ? rest / a1 : topX;
    const first = lo + ((((rest % b1) * inv - lo) % b1) + b1) % b1;
    if (first <= hi) total += (hi - first) / b1 + 1n;
  }
  return total;
}

const out = [];
for (let i = 0; i < Number(data[0]); i++) {
  out.push(String(fenceWays(...data.slice(7 * i + 1, 7 * i + 8).map((x) => BigInt(x)))));
}
console.log(out.join("\n"));
