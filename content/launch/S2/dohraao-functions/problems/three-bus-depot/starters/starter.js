const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
let pos = 0;

// Return the gcd of a and b with Euclid's rule.
// The values are BigInt (write 0n, not 0), because the answer can reach about 10^18.
function gcdOf(a, b) {
  // TODO: your code here
  return 1n;
}

// Return the lcm of a and b. Tip: divide by the gcd first, then multiply.
function lcmOf(a, b) {
  // TODO: your code here
  return 0n;
}

// One test case: read three gaps, push the first time all three buses leave together.
function solve(out) {
  const a = BigInt(data[pos++]), b = BigInt(data[pos++]), c = BigInt(data[pos++]);
  out.push(lcmOf(lcmOf(a, b), c).toString());
}

const t = Number(data[pos++]);
const out = [];
for (let k = 0; k < t; k++) {
  solve(out);
}
process.stdout.write(out.join("\n") + "\n");
