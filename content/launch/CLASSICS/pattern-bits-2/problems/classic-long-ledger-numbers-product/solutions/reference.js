const [a, b] = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// res[at..at+2n) gets the products by place of x[i..i+n) and y[j..j+n), before any carry.
// stack is one buffer for the sums and the middle products, used from position free on.
function karatsuba(x, i, y, j, n, res, at, stack, free) {
  if (n <= 32) {
    for (let p = 0; p < 2 * n; p++) res[at + p] = 0;
    for (let p = 0; p < n; p++) {
      const v = x[i + p];
      for (let q = 0; q < n; q++) res[at + p + q] += v * y[j + q];
    }
    return;
  }
  const h = n >> 1;
  const m = n - h;
  karatsuba(x, i, y, j, h, res, at, stack, free);
  karatsuba(x, i + h, y, j + h, m, res, at + 2 * h, stack, free);
  const sx = free;
  const sy = free + m;
  const mid = free + 2 * m;
  for (let p = 0; p < m; p++) {
    stack[sx + p] = x[i + h + p] + (p < h ? x[i + p] : 0);
    stack[sy + p] = y[j + h + p] + (p < h ? y[j + p] : 0);
  }
  karatsuba(stack, sx, stack, sy, m, stack, mid, stack, free + 4 * m);
  for (let p = 0; p < 2 * h; p++) stack[mid + p] -= res[at + p];
  for (let p = 0; p < 2 * m; p++) stack[mid + p] -= res[at + 2 * h + p];
  for (let p = 0; p < 2 * m; p++) res[at + h + p] += stack[mid + p];
}

// a and b are strings of digits; return their product as a string.
function multiply(a, b) {
  const n = Math.ceil(Math.max(a.length, b.length) / 3);
  const limbs = (s) => {
    const out = new Float64Array(n);
    for (let i = 0; i < n; i++) {
      const end = s.length - 3 * i;
      if (end > 0) out[i] = Number(s.slice(Math.max(0, end - 3), end));
    }
    return out;
  };
  const res = new Float64Array(2 * n);
  karatsuba(limbs(a), 0, limbs(b), 0, n, res, 0, new Float64Array(8 * n + 2000), 0);
  const parts = [];
  let carry = 0;
  for (let i = 0; i < 2 * n; i++) {
    const value = res[i] + carry;
    carry = Math.floor(value / 1000);
    parts.push(String(value % 1000).padStart(3, "0"));
  }
  return parts.reverse().join("").replace(/^0+(?=\d)/, "");
}

console.log(multiply(a, b));
