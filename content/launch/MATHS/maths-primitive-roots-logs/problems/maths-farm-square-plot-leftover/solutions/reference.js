const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

const P = 1000000007;
function mulmod(x, y) {
  return (((x * Math.floor(y / 65536)) % P) * 65536 + x * (y % 65536)) % P;
}

// D and s are numbers, k is a BigInt. Return [x, y] modulo 1000000007, or [-1, -1].
function farmPlots(D, s, k) {
  let a0 = Math.floor(Math.sqrt(D));
  while (a0 * a0 > D) a0--;
  while ((a0 + 1) * (a0 + 1) <= D) a0++;
  if (a0 * a0 === D) return [-1, -1];
  let m = 0, d = 1, a = a0;
  let oldX = 1, x1 = a0, oldY = 0, y1 = 1, r = 0;
  while (true) {
    m = d * a - m;
    d = (D - m * m) / d;
    a = Math.floor((a0 + m) / d);
    r++;
    if (a === 2 * a0) break;
    const nx = (mulmod(a, x1) + oldX) % P, ny = (mulmod(a, y1) + oldY) % P;
    oldX = x1; x1 = nx;
    oldY = y1; y1 = ny;
  }
  let e;
  if (s === -1) {
    if (r % 2 === 0) return [-1, -1];
    e = 2n * k - 1n;
  } else {
    e = r % 2 ? 2n * k : k;
  }
  const dm = D % P;
  let x = 1, y = 0;
  while (e) {
    if (e & 1n) {
      const nx = (mulmod(x, x1) + mulmod(mulmod(dm, y), y1)) % P;
      y = (mulmod(x, y1) + mulmod(y, x1)) % P;
      x = nx;
    }
    const nx = (mulmod(x1, x1) + mulmod(mulmod(dm, y1), y1)) % P;
    y1 = (2 * mulmod(x1, y1)) % P;
    x1 = nx;
    e >>= 1n;
  }
  return [x, y];
}

for (let i = 0; i < Number(data[0]); i++) {
  const res = farmPlots(Number(data[1 + 3 * i]), Number(data[2 + 3 * i]), BigInt(data[3 + 3 * i]));
  console.log(res[0] < 0 ? "-1" : res.join(" "));
}
