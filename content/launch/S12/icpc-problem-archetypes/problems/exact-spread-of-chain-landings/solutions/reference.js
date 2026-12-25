const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// over i = 0..n with v = (a*i+b)/c: sum of v, of i*v, of v*v (all BigInt)
function sums(a, b, c, n) {
  if (a >= c || b >= c) {
    const u = a / c;
    const w = b / c;
    const [f, g, h] = sums(a % c, b % c, c, n);
    const one = (n * (n + 1n)) / 2n;
    const two = (n * (n + 1n) * (2n * n + 1n)) / 6n;
    return [
      f + u * one + w * (n + 1n),
      g + u * two + w * one,
      h + u * u * two + w * w * (n + 1n) + 2n * u * w * one + 2n * u * g + 2n * w * f,
    ];
  }
  const top = (a * n + b) / c;
  if (top === 0n) return [0n, 0n, 0n];
  const [f1, g1, h1] = sums(c, c - b - 1n, a, top - 1n);
  const f = n * top - f1;
  const g = (top * n * (n + 1n) - h1 - f1) / 2n;
  const h = n * top * (top + 1n) - 2n * g1 - 2n * f1 - f;
  return [f, g, h];
}

// Return [p, q] of the variance in lowest terms (arguments are BigInt).
function wearSpread(n, m, a, b) {
  a %= m;
  b %= m;
  const [f, g, h] = sums(a, b, m, n - 1n);
  const one = (n * (n - 1n)) / 2n;
  const two = (n * (n - 1n) * (2n * n - 1n)) / 6n;
  const s1 = a * one + b * n - m * f;
  const s2 = a * a * two + 2n * a * b * one + b * b * n - 2n * m * (a * g + b * f) + m * m * h;
  const num = n * s2 - s1 * s1;
  const den = n * n;
  let x = num;
  let y = den;
  while (y !== 0n) [x, y] = [y, x % y];
  return [num / x, den / x];
}

const out = [];
for (let c = 0; c < Number(data[0]); c++) {
  const [n, m, a, b] = data.slice(1 + 4 * c, 5 + 4 * c).map(BigInt);
  const [p, q] = wearSpread(n, m, a, b);
  out.push(`${p} ${q}`);
}
console.log(out.join("\n"));
