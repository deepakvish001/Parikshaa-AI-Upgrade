const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 1000000007;

const mulMod = (a, b) => {
  let r = (Math.imul(a, b) - Math.imul(Math.floor((a * b) / MOD), MOD)) | 0;
  if (r < 0) r += MOD;
  if (r >= MOD) r -= MOD;
  return r;
};
// out[(i + j) % m] += a[i] * b[j]
const conv = (a, b, out) => {
  const m = a.length;
  for (let i = 0; i < m; i++) {
    if (a[i] === 0) continue;
    for (let j = 0, at = i; j < m; j++) {
      out[at] = (out[at] + mulMod(a[i], b[j])) % MOD;
      if (++at === m) at = 0;
    }
  }
  return out;
};
const flip = (a) => a.map((_, i) => a[(a.length - i) % a.length]);

// buttons holds [kind, d]; n is a BigInt.
function handCounts(m, s, n, buttons) {
  let turn = new Array(m).fill(0);
  let mirror = new Array(m).fill(0);
  for (const [kind, d] of buttons) (kind ? mirror : turn)[d]++;
  let v = Array.from({ length: m }, (_, i) => (i === s ? 1 : 0));
  for (let e = n; e > 0n; e >>= 1n) {
    if (e & 1n) v = conv(flip(v), mirror, conv(v, turn, new Array(m).fill(0)));
    const t = conv(flip(mirror), mirror, conv(turn, turn, new Array(m).fill(0)));
    const f = conv(flip(turn), mirror, conv(mirror, turn, new Array(m).fill(0)));
    turn = t;
    mirror = f;
  }
  return v;
}

const m = Number(data[0]);
const s = Number(data[1]);
const b = Number(data[3]);
const buttons = Array.from({ length: b }, (_, i) => [Number(data[4 + 2 * i]), Number(data[5 + 2 * i])]);
console.log(handCounts(m, s, BigInt(data[2]), buttons).join(" "));
