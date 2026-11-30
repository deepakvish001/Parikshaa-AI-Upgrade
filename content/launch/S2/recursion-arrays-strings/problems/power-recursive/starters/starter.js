const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const MOD = 1000000007n;

// Return b^e % MOD for 0 <= b < MOD, using recursion (no loop).
// Base case: e === 0. Recursive case: (b * powMod(b, e - 1)) % MOD.
// b is a BigInt (write 1n for one), because b * rest can pass 2^53.
function powMod(b, e) {
  // TODO: your code here
  return 0n;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  let b = BigInt(data[1 + 2 * k]);
  const e = Number(data[2 + 2 * k]);
  // TODO: b can be negative. Map it into 0 .. MOD - 1 here, before the call.
  out.push(String(powMod(b, e)));
}
process.stdout.write(out.join("\n") + "\n");
