const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// e can be 10^18 and half * half can be about 10^18, both above 2^53, so we use BigInt.
const MOD = 998244353n;

let frames = 0;

function fastPow(b, e) {
  // fastPow calls itself only once, so every call is one frame deeper: calls = depth.
  frames++;
  // Base case: b^0 = 1. This is a frame too.
  if (e === 0n) return 1n;
  // Leap of faith: half = b^(e / 2) % MOD. Call ONCE, then square.
  const half = fastPow(b, e / 2n);
  let result = (half * half) % MOD;
  // e odd: e = 2 * (e / 2) + 1, so one more b.
  if (e % 2n === 1n) result = (result * b) % MOD;
  return result;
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
