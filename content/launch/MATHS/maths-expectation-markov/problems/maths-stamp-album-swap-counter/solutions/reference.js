const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 998244353;

function times(x, y) {
  return (((x * (y >>> 16)) % MOD) * 65536 + x * (y & 65535)) % MOD;
}

// n designs, d spares buy one swap, h designs and r spares held now. Return the answer mod 998244353.
function expectedPackets(n, d, h, r) {
  if (h + Math.floor(r / d) >= n) return 0;
  let inv = 1;
  let base = n;
  let e = MOD - 2;
  while (e > 0) {
    if (e % 2 === 1) inv = times(inv, base);
    base = times(base, base);
    e = Math.floor(e / 2);
  }
  let cur = new Int32Array(d * n + 2);
  let nxt = new Int32Array(d * n + 2);
  for (let i = n - 1; i >= h; i--) {
    const size = d * (n - i);
    const spare = times(i, inv);
    const fresh = times(n - i, inv);
    cur[size] = 0;
    for (let j = size - 1; j >= 0; j--) cur[j] = (1 + times(spare, cur[j + 1]) + times(fresh, nxt[j])) % MOD;
    [cur, nxt] = [nxt, cur];
  }
  return nxt[r];
}

console.log(expectedPackets(data[0], data[1], data[2], data[3]));
