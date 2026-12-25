const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// s is a string of 0 and 1. Return the places (from 1) of a smallest set of turns, or null if impossible.
function frameTurns(s, k) {
  const n = s.length;
  let g = n;
  let b = k;
  while (b) [g, b] = [b, g % b];
  const size = n / g;
  const x = new Int8Array(n);
  const ones = new Int32Array(g);
  const flip = new Int8Array(g);
  for (let r = 0; r < g; r++) {
    let j = r;
    let value = 0;
    for (let step = 0; step < size; step++) {
      x[j] = value;
      j = (j + k) % n;
      value ^= Number(s[j]) ^ Number(s[(j + n - 1) % n]);
    }
    if (value) return null;
  }
  let parity = Number(s[0]);
  for (let u = 0; u < k; u++) parity ^= x[(n - u) % n];
  const odd = (k / g) % 2;
  if (!odd && parity) return null;
  for (let i = 0; i < n; i++) ones[i % g] += x[i];
  let chosen = 0;
  let cheapest = 0;
  for (let r = 0; r < g; r++) {
    flip[r] = 2 * ones[r] > size ? 1 : 0;
    chosen ^= flip[r];
    if (Math.abs(size - 2 * ones[r]) < Math.abs(size - 2 * ones[cheapest])) cheapest = r;
  }
  if (odd && chosen !== parity) flip[cheapest] ^= 1;
  const places = [];
  for (let i = 0; i < n; i++) if (x[i] ^ flip[i % g]) places.push(i + 1);
  return places;
}

const out = [];
let at = 1;
for (let q = 0; q < Number(data[0]); q++) {
  const places = frameTurns(data[at + 2], Number(data[at + 1]));
  at += 3;
  out.push(places === null ? "-1" : [places.length, ...places].join(" "));
}
console.log(out.join("\n"));
