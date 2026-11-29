// Int32Array keeps 4-byte ints, like int[] in Java: 20 MB for 5 * 10^6 values.
// A * x + C stays below 2^53, so plain Numbers are exact there. A product a * b
// can reach 10^18, past 2^53, so mulMod splits b into 2 halves of 15 bits.
const [n, s, A, C] = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const M = 1000000001;
const P = 1000000007;

function mulMod(a, b) {
  const hi = Math.floor(b / 32768);
  const lo = b % 32768;
  return (((a * hi) % P) * 32768 + a * lo) % P;
}

const a = new Int32Array(n);
let x = s;
for (let i = 0; i < n; i++) {
  x = (A * x + C) % M;
  a[i] = x;
}
let total = 0;
for (let i = 0, j = n - 1; i < j; i++, j--) total = (total + 2 * mulMod(a[i], a[j])) % P;
if (n % 2 === 1) total = (total + mulMod(a[n >> 1], a[n >> 1])) % P;
process.stdout.write(`${total}\n`);
