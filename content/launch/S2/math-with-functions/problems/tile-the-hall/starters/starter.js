const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the greatest common divisor of a and b.
// Tip: Euclid's rule, gcd(a, b) = gcd(b, a % b) and gcd(a, 0) = a.
function gcdOf(a, b) {
  // TODO: your code here
  return 1;
}

// The count can reach about 10^18, past the exact range of a JS number, so use BigInt for it.
const t = Number(data[0]);
const out = [];
let pos = 1;
for (let k = 0; k < t; k++) {
  const a = Number(data[pos]), b = Number(data[pos + 1]);
  pos += 2;
  const side = gcdOf(a, b);
  const count = BigInt(a / side) * BigInt(b / side);
  out.push(side + " " + count.toString());
}
process.stdout.write(out.join("\n") + "\n");
