const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the greatest common divisor of a and b (Euclid).
function gcdOf(a, b) {
  // TODO: your code here
  return 1;
}

// Return the least common multiple of a and b, as a BigInt (it can reach about 10^18).
// Tip: divide first, then multiply: BigInt(a / gcdOf(a, b)) * BigInt(b).
function lcmOf(a, b) {
  // TODO: your code here
  return 0n;
}

const t = Number(data[0]);
const out = [];
let pos = 1;
for (let k = 0; k < t; k++) {
  const a = Number(data[pos]), b = Number(data[pos + 1]);
  pos += 2;
  out.push(lcmOf(a, b).toString());
}
process.stdout.write(out.join("\n") + "\n");
