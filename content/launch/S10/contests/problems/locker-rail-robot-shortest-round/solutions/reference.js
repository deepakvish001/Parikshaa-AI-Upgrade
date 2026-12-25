const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const M = 998244353;

function times(a, b) {
  return (((a * (b >>> 16)) % M) * 65536 + a * (b & 65535)) % M;
}

function expectedWalk(n, s, x, p) {
  let inv = 1;
  let base = 100;
  let e = M - 2;
  while (e > 0) {
    if (e % 2 === 1) inv = times(inv, base);
    base = times(base, base);
    e = Math.floor(e / 2);
  }
  const far = [];
  for (let i = 0; i < n; i++) far.push([Math.abs(x[i] - s), x[i] > s ? 1 : 0, p[i]]);
  far.sort((a, b) => b[0] - a[0]);
  const none = [1, 1];
  let total = 0;
  for (let i = 0; i < n; i++) {
    const [d, side, percent] = far[i];
    none[side] = times(times(none[side], 100 - percent), inv);
    const below = i + 1 < n ? far[i + 1][0] : 0;
    const left = (1 - none[0] + M) % M;
    const right = (1 - none[1] + M) % M;
    const sum = (left + right + times(left, right)) % M;
    total = (total + times((d - below) % M, sum)) % M;
  }
  return total;
}

const n = data[0];
const s = data[1];
const x = [];
const p = [];
for (let i = 0; i < n; i++) {
  x.push(data[2 + 2 * i]);
  p.push(data[3 + 2 * i]);
}
console.log(expectedWalk(n, s, x, p));
