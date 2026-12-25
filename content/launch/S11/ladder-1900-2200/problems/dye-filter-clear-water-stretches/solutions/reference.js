const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// m[c] is the filter size of dye c (m[0] unused). Return the number of clear stretches.
function clearStretches(m, drops) {
  const P = 2147483647, Q = 2147483629;
  const a = m.map(() => 1 + Math.floor(Math.random() * (P - 2)));
  const b = m.map(() => 1 + Math.floor(Math.random() * (Q - 2)));
  const fullA = m.map((size, c) => Number((BigInt(a[c]) * BigInt(size)) % BigInt(P)));
  const fullB = m.map((size, c) => Number((BigInt(b[c]) * BigInt(size)) % BigInt(Q)));
  const count = new Array(m.length).fill(0);
  const seen = new Map([[0, 1]]);
  let x = 0, y = 0, total = 0;
  for (const c of drops) {
    x = (x + a[c]) % P;
    y = (y + b[c]) % Q;
    if (++count[c] === m[c]) {
      count[c] = 0;
      x = (x - fullA[c] + P) % P;
      y = (y - fullB[c] + Q) % Q;
    }
    const key = x * 2097152 + (y % 2097152);
    const old = seen.get(key) || 0;
    total += old;
    seen.set(key, old + 1);
  }
  return total;
}

const k = data[1];
console.log(String(clearStretches([0, ...data.slice(2, 2 + k)], data.slice(2 + k))));
