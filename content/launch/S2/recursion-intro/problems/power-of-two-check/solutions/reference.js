const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// n can be up to 10^18, above 2^53, so we use BigInt (1n, 2n, ...).
function isPowerOfTwo(n) {
  // Base case 1: one team left is the champion, and 1 = 2^0.
  if (n === 1n) return true;
  // Base case 2: an odd number of teams (more than 1) cannot be paired.
  if (n % 2n === 1n) return false;
  // Recursive case: n is even, so the next round has n / 2 teams.
  return isPowerOfTwo(n / 2n);
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const n = BigInt(data[1 + k]);
  out.push(isPowerOfTwo(n) ? "YES" : "NO");
}
process.stdout.write(out.join("\n") + "\n");
