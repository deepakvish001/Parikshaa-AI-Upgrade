const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
let pos = 0;

// Euclid: gcd(a, b) = gcd(b, a % b), and gcd(a, 0) = a.
// The answer can reach about 10^18, past the exact range of a JS number,
// so every value here is a BigInt.
function gcdOf(a, b) {
  while (b !== 0n) {
    const r = a % b;
    a = b;
    b = r;
  }
  return a;
}

// Divide first, then multiply.
function lcmOf(a, b) {
  return (a / gcdOf(a, b)) * b;
}

// One test case: three gaps in, one time out.
function solve(out) {
  const a = BigInt(data[pos++]), b = BigInt(data[pos++]), c = BigInt(data[pos++]);
  const ab = lcmOf(a, b);
  out.push(lcmOf(ab, c).toString());
}

const t = Number(data[pos++]);
const out = [];
for (let k = 0; k < t; k++) {
  solve(out);
}
process.stdout.write(out.join("\n") + "\n");
