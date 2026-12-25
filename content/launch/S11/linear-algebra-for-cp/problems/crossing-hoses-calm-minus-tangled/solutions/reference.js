const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

const MOD = 998244353;
function mul(a, b) {
  return (((a * (b >>> 15)) % MOD) * 32768 + a * (b & 32767)) % MOD;
}
function power(b, e) {
  let r = 1;
  for (; e > 0; e >>= 1, b = mul(b, b)) if (e & 1) r = mul(r, b);
  return r;
}

function hoseBalance(n, can) {
  const a = can.map((row) => Array.from(row, Number));
  let det = 1;
  let sign = 1;
  for (let col = 0; col < n; col++) {
    let pivot = col;
    while (pivot < n && a[pivot][col] === 0) pivot++;
    if (pivot === n) return 0;
    if (pivot !== col) {
      [a[pivot], a[col]] = [a[col], a[pivot]];
      sign = -sign;
    }
    det = mul(det, a[col][col]);
    const inv = power(a[col][col], MOD - 2);
    for (let r = col + 1; r < n; r++) {
      const f = mul(a[r][col], inv);
      if (f === 0) continue;
      const g = MOD - f;
      for (let c = col; c < n; c++) a[r][c] = (a[r][c] + mul(g, a[col][c])) % MOD;
    }
  }
  return sign < 0 ? (MOD - det) % MOD : det;
}

const n = Number(data[0]);
console.log(String(hoseBalance(n, data.slice(1, 1 + n))));
