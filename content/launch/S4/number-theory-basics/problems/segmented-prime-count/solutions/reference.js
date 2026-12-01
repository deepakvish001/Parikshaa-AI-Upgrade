// R <= 10^12 < 2^53, so plain Numbers are exact here, including p * p <= 10^12.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const t = Number(data[0]);
const Ls = [], Rs = [];
let maxR = 1;
for (let i = 0; i < t; i++) {
  Ls.push(Number(data[1 + 2 * i]));
  Rs.push(Number(data[2 + 2 * i]));
  if (Rs[i] > maxR) maxR = Rs[i];
}
// Base primes up to the exact integer square root of max R.
let top = Math.floor(Math.sqrt(maxR));
while (top * top > maxR) top--;
while ((top + 1) * (top + 1) <= maxR) top++;
const base = new Uint8Array(top + 1).fill(1);
const primes = [];
for (let p = 2; p <= top; p++) {
  if (!base[p]) continue;
  primes.push(p);
  for (let m = p * p; m <= top; m += p) base[m] = 0;
}
const out = [];
for (let i = 0; i < t; i++) {
  const L = Ls[i], R = Rs[i];
  const seg = new Uint8Array(R - L + 1).fill(1);
  for (const p of primes) {
    if (p * p > R) break;
    const rem = L % p;  // exact for integers; no float division
    const start = Math.max(p * p, rem === 0 ? L : L + (p - rem));
    for (let m = start; m <= R; m += p) seg[m - L] = 0;
  }
  if (L === 1) seg[0] = 0;
  let cnt = 0;
  for (let k = 0; k < seg.length; k++) cnt += seg[k];
  out.push(String(cnt));
}
process.stdout.write(out.join("\n") + "\n");
