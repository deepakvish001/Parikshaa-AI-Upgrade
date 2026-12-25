const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

const MOD = 1000000007;
const mul = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;

function totalWaste(s, r) {
  const n = s.length;
  let q = 0;
  for (const ch of s) if (ch === "?") q++;
  const fact = [1];
  for (let i = 1; i <= n; i++) fact.push(mul(fact[i - 1], i));
  const inv = new Array(n + 1);
  let base = fact[n], out = 1;
  for (let e = MOD - 2; e > 0; e = Math.floor(e / 2)) {
    if (e % 2 === 1) out = mul(out, base);
    base = mul(base, base);
  }
  inv[n] = out;
  for (let i = n; i > 0; i--) inv[i - 1] = mul(inv[i], i);
  const choose = (a, b) => (a < 0 || b < 0 || b > a ? 0 : mul(mul(fact[a], inv[b]), inv[a - b]));
  const fixedFixed = choose(q, r), markFixed = choose(q - 1, r - 1);
  const fixedMark = choose(q - 1, r), markMark = choose(q - 2, r - 1);
  let ones = 0, marks = 0, total = 0;
  for (const ch of s) {
    if (ch === "0") {
      total = (total + mul(ones, fixedFixed) + mul(marks, markFixed)) % MOD;
    } else if (ch === "?") {
      total = (total + mul(ones, fixedMark) + mul(marks, markMark)) % MOD;
      marks++;
    } else {
      ones++;
    }
  }
  return total;
}

console.log(totalWaste(data[2], Number(data[1])));
