const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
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
// A packed number key would pass 2^53, so the key is the string "dx,dy".
const cnt = new Map();   // direction -> stalls on that ray so far
let best = 0;
for (let i = 0; i < n; i++) {
  const x = data[1 + 2 * i], y = data[2 + 2 * i];
  const g = gcdAbs(x, y);   // never 0 because (x, y) is not the tower
  const key = (x / g) + "," + (y / g);   // the signs stay as they are
  const now = (cnt.get(key) || 0) + 1;
  cnt.set(key, now);
  if (now > best) best = now;
}
process.stdout.write(best + "\n");
