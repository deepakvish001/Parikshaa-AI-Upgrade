const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 1000000007;

const mulmod = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;

function matmul(x, y) {
  return x.map((row) =>
    y[0].map((_, j) => {
      let total = 0;
      for (let m = 0; m < y.length; m++) if (row[m]) total = (total + mulmod(row[m], y[m][j])) % MOD;
      return total;
    }),
  );
}

// n is a BigInt.
function releasePain(n, k) {
  const size = 3 * (k + 1);
  let step = Array.from({ length: size }, () => new Array(size).fill(0));
  let vec = [new Array(size).fill(0)];
  vec[0][0] = 1;
  for (let s = 0; s <= k; s++) {
    for (let j = 0; j < 3; j++) step[3 * s + j][j] = 1;
    if (s < k) {
      const t = 3 * (s + 1);
      step[3 * s][t] = step[3 * s][t + 1] = step[3 * s][t + 2] = 1;
      step[3 * s + 1][t + 1] = 1;
      step[3 * s + 1][t + 2] = 2;
      step[3 * s + 2][t + 2] = 1;
    }
  }
  while (n > 0n) {
    if (n & 1n) vec = matmul(vec, step);
    step = matmul(step, step);
    n >>= 1n;
  }
  let total = 0;
  for (let s = 0; s <= k; s++) total = (total + vec[0][3 * s + 2]) % MOD;
  return total;
}

console.log(releasePain(BigInt(data[0]), Number(data[1])));
