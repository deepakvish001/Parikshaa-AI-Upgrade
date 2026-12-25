const words = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function common(a, b) {
  while (b !== 0) [a, b] = [b, a % b];
  return Math.abs(a);
}

// Corner i is at (x[i], y[i]); m is a BigInt. Return the smallest k as a number.
function smallestScale(m, x, y) {
  const n = x.length;
  let twice = 0n, border = 0;
  for (let i = 0; i < n; i++) {
    const j = (i + n - 1) % n;
    twice += BigInt(x[j] * y[i] - y[j] * x[i]);
    border += common(x[i] - x[j], y[i] - y[j]);
  }
  if (twice < 0n) twice = -twice;
  const edge = BigInt(border);
  let low = 1, high = 3000000000;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    const k = BigInt(mid);
    const roses = (twice * k * k - edge * k) / 2n + 1n;
    if (roses >= m) high = mid;
    else low = mid + 1;
  }
  return low;
}

const n = Number(words[0]);
const x = [], y = [];
for (let i = 0; i < n; i++) {
  x.push(Number(words[2 + 2 * i]));
  y.push(Number(words[3 + 2 * i]));
}
console.log(String(smallestScale(BigInt(words[1]), x, y)));
