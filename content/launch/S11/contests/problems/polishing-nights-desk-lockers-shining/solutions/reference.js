const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
function findDull(jump, x) {
  while (jump[x] !== x) {
    jump[x] = jump[jump[x]];
    x = jump[x];
  }
  return x;
}

// nights holds [l, r], asks holds [a, b, k]. Return the answer for each inspector.
function firstNights(n, nights, asks) {
  const BITS = 15;
  const m = nights.length;
  let row = new Int32Array(n).fill(m + 1);
  const jump = new Int32Array(n + 2).map((_, i) => i);
  for (let night = 1; night <= m; night++) {
    const [l, r] = nights[night - 1];
    for (let x = findDull(jump, l); x <= r; x = findDull(jump, x)) {
      row[x - 1] = night;
      jump[x] = x + 1;
    }
  }
  const zeros = [], count = [];
  for (let bit = BITS - 1; bit >= 0; bit--) {
    const z = new Int32Array(n + 1);
    for (let i = 0; i < n; i++) z[i + 1] = z[i] + 1 - ((row[i] >> bit) & 1);
    zeros[bit] = z;
    count[bit] = z[n];
    const next = new Int32Array(n);
    let low = 0, high = z[n];
    for (const v of row) {
      if ((v >> bit) & 1) next[high++] = v;
      else next[low++] = v;
    }
    row = next;
  }
  return asks.map(([a, b, k]) => {
    let lo = a - 1, hi = b, value = 0;
    for (let bit = BITS - 1; bit >= 0; bit--) {
      const zl = zeros[bit][lo], zr = zeros[bit][hi];
      if (k <= zr - zl) {
        lo = zl;
        hi = zr;
      } else {
        k -= zr - zl;
        value |= 1 << bit;
        lo = count[bit] + lo - zl;
        hi = count[bit] + hi - zr;
      }
    }
    return value <= m ? value : -1;
  });
}

const [n, m, q] = data;
const nights = [], asks = [];
for (let i = 0; i < m; i++) nights.push([data[3 + 2 * i], data[4 + 2 * i]]);
for (let j = 0; j < q; j++) asks.push(data.slice(3 + 2 * m + 3 * j, 6 + 2 * m + 3 * j));
console.log(firstNights(n, nights, asks).join("\n"));
