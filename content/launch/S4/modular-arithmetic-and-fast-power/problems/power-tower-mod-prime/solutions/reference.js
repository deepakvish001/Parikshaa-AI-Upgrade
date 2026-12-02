const tokens = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 1000000007;

// x * y mod m for x, y < m < 2^31, without passing 2^53: split y into 15-bit halves.
function mulMod(x, y, m) {
  return ((x * (y >>> 15)) % m * 32768 + x * (y & 32767)) % m;
}

// base^exp mod m, iterative (exp is a plain number up to 10^9 here).
function powerMod(base, exp, m) {
  let result = 1 % m;
  base %= m;
  while (exp > 0) {
    if (exp % 2 === 1) result = mulMod(result, base, m);
    base = mulMod(base, base, m);
    exp = Math.floor(exp / 2);
  }
  return result;
}

let pos = 0;
const q = Number(tokens[pos++]);
const out = [];
for (let k = 0; k < q; k++) {
  const base = Number(BigInt(tokens[pos++]) % BigInt(MOD));   // a can be up to 10^18: reduce it as a BigInt
  const b = Number(tokens[pos++]), c = Number(tokens[pos++]);
  if (base === 0) {
    out.push(b === 0 && c > 0 ? 1 : 0);
  } else {
    const e = powerMod(b, c, MOD - 1);
    out.push(powerMod(base, e, MOD));
  }
}
process.stdout.write(out.join("\n") + "\n");
