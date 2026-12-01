const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const x = new Array(n), y = new Array(n);
for (let i = 0; i < n; i++) {
  x[i] = data[1 + 2 * i];
  y[i] = data[2 + 2 * i];
}
function gcdAbs(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}
// A packed number key would pass 2^53, but after the sign fix dx and dy each fit in a 32-bit int.
// So this is a small hash set of pairs: 2 Int32Array columns with linear probing.
const BITS = 22, SIZE = 1 << BITS, MASK = SIZE - 1;   // 4 194 304 slots for at most 1 124 250 pairs
const keyX = new Int32Array(SIZE), keyY = new Int32Array(SIZE), used = new Uint8Array(SIZE);
let count = 0;
function add(dx, dy) {
  let h = (Math.imul(dx, 0x9e3779b1) ^ Math.imul(dy + 0x5bd1e995, 0x85ebca77)) >>> (32 - BITS);
  while (used[h]) {
    if (keyX[h] === dx && keyY[h] === dy) return;   // already in the set
    h = (h + 1) & MASK;
  }
  used[h] = 1;
  keyX[h] = dx;
  keyY[h] = dy;
  count++;
}
for (let i = 0; i < n; i++) {
  for (let j = i + 1; j < n; j++) {
    let dx = x[j] - x[i], dy = y[j] - y[i];
    const g = gcdAbs(dx, dy);   // 0 only when the 2 posts stand at 1 point
    if (g === 0) continue;
    dx /= g;
    dy /= g;
    if (dx < 0 || (dx === 0 && dy < 0)) {   // (dx, dy) and (-dx, -dy) are 1 direction
      dx = -dx;
      dy = -dy;
    }
    add(dx, dy);
  }
}
process.stdout.write(count + "\n");
