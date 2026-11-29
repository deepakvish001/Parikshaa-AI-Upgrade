const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// b and e are BigInt (e can be 10^18): use 0n, 1n, 2n, e / 2n, e % 2n, and % MOD.
const MOD = 998244353n;

let frames = 0;

// Return b^e % MOD by fast power: half = fastPow(b, e / 2n) ONCE, square it, times b if e is odd.
// Take % MOD after every product. Base case: e === 0n returns 1n.
// Add 1 to frames (a normal number) in every call (the e === 0n call too).
function fastPow(b, e) {
  // TODO: your code here
  return 0n;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const b = BigInt(data[1 + 2 * k]) % MOD;
  const e = BigInt(data[2 + 2 * k]);
  frames = 0;
  const value = fastPow(b, e);
  out.push(value + " " + frames);
}
process.stdout.write(out.join("\n") + "\n");
