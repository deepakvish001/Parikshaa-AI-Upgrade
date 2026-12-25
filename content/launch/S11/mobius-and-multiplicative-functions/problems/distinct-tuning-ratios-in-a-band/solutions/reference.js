const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let prefix = null;

function floorSum(n, m, a, b) {
  let total = 0;
  for (;;) {
    if (a >= m) {
      total += (((n - 1) * n) / 2) * Math.floor(a / m);
      a %= m;
    }
    if (b >= m) {
      total += n * Math.floor(b / m);
      b %= m;
    }
    const top = a * n + b;
    if (top < m) return total;
    n = Math.floor(top / m);
    b = top % m;
    [m, a] = [a, m];
  }
}

function mertens() {
  const L = 1000000;
  const mu = new Int32Array(L + 1);
  mu[1] = 1;
  for (let d = 1; d <= L; d++) for (let x = 2 * d; x <= L; x += d) mu[x] -= mu[d];
  prefix = new Int32Array(L + 1);
  for (let x = 1; x <= L; x++) prefix[x] = prefix[x - 1] + mu[x];
}
function countRatios(n, a, b, c, d) {
  if (prefix === null) mertens();
  let total = 0;
  for (let g = 1; g <= n; ) {
    const m = Math.floor(n / g);
    const last = Math.floor(n / m);
    total += (prefix[last] - prefix[g - 1]) * (floorSum(m, d, c, c) - floorSum(m, b, a, a - 1));
    g = last + 1;
  }
  return total;
}

for (let i = 0; i < data[0]; i++) console.log(String(countRatios(...data.slice(1 + 5 * i, 6 + 5 * i))));
