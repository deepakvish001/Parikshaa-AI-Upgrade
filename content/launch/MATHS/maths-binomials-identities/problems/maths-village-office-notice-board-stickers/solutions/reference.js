const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;

function mul(a, b) {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}

// q[i] is [n, m, g]. Return one answer for each, modulo 1000000007.
function boardPatterns(q) {
  let top = 1;
  for (const [n] of q) top = Math.max(top, n * n + 1);
  const fact = new Int32Array(top);
  const inv = new Int32Array(top);
  fact[0] = 1;
  for (let i = 1; i < top; i++) fact[i] = mul(fact[i - 1], i);
  let base = fact[top - 1];
  let r = 1;
  for (let e = MOD - 2; e > 0; e >>= 1) {
    if (e & 1) r = mul(r, base);
    base = mul(base, base);
  }
  inv[top - 1] = r;
  for (let i = top - 1; i > 0; i--) inv[i - 1] = mul(inv[i], i);
  const choose = (a, b) => mul(mul(fact[a], inv[b]), inv[a - b]);
  return q.map(([n, m, g]) => {
    const cells = n * n;
    const odd = n % 2;
    // fixed cells, cycle length, how many moves look like this
    const moves = [[cells, 1, 1], [odd, 2, 1], [odd, 4, 2]];
    if (g) moves.push([n * odd, 2, 2], [n, 2, 2]);
    let total = 0;
    for (const [f, len, times] of moves) {
      let fixed = 0;
      if (f === cells) {
        fixed = choose(cells, m);
      } else {
        const rest = (cells - f) / len;
        for (let c = 0; c <= Math.min(f, m); c++) {
          if ((m - c) % len === 0 && (m - c) / len <= rest) fixed = (fixed + mul(choose(f, c), choose(rest, (m - c) / len))) % MOD;
        }
      }
      total = (total + times * fixed) % MOD;
    }
    return mul(total, g ? 125000001 : 250000002); // 1/8 and 1/4
  });
}

const q = [];
for (let i = 0; i < data[0]; i++) q.push([data[1 + 3 * i], data[2 + 3 * i], data[3 + 3 * i]]);
console.log(boardPatterns(q).join("\n"));
