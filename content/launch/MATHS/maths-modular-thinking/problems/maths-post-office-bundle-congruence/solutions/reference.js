const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [count of x in lo..hi with a*x % m == b, smallest such x or -1].
function solveBundles(a, b, m, lo, hi) {
  let oldR = a % m, r = m, oldS = 1, s = 0;
  while (r !== 0) {
    const q = Math.floor(oldR / r);
    [oldR, r] = [r, oldR - q * r];
    [oldS, s] = [s, oldS - q * s];
  }
  const g = oldR;
  if (b % g !== 0) return [0, -1];
  const step = m / g;
  const inverse = ((oldS % step) + step) % step;
  const x0 = Number((BigInt(b / g) * BigInt(inverse)) % BigInt(step));
  const first = lo + ((((x0 - lo) % step) + step) % step);
  if (first > hi) return [0, -1];
  return [Math.floor((hi - first) / step) + 1, first];
}

const out = [];
for (let i = 0; i < data[0]; i++) {
  const [a, b, m, lo, hi] = data.slice(1 + 5 * i, 6 + 5 * i);
  out.push(solveBundles(a, b, m, lo, hi).join(" "));
}
console.log(out.join("\n"));
