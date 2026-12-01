const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const MOD = 1000000007n;

// b^e % MOD for 0 <= b < MOD, with one call per step of e.
// b * rest can reach 1e18, far above 2^53, so the values are BigInt.
function powMod(b, e) {
  // Base case: b^0 = 1.
  if (e === 0) return 1n;
  // Leap of faith: powMod(b, e - 1) is b^(e - 1) % MOD. Multiply by b once more, then take %.
  const rest = powMod(b, e - 1);
  return (b * rest) % MOD;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  let b = BigInt(data[1 + 2 * k]);
  const e = Number(data[2 + 2 * k]);
  // Map a negative b into 0 .. MOD - 1 first: in JS -2n % MOD is -2n, so add MOD.
  b = ((b % MOD) + MOD) % MOD;
  out.push(String(powMod(b, e)));
}
process.stdout.write(out.join("\n") + "\n");
