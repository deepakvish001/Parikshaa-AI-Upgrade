const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Euclid: gcd(a, b) = gcd(b, a % b), and gcd(a, 0) = a.
// Values are at most 10^12, well inside the exact range of a JS number.
function gcdOf(a, b) {
  while (b !== 0) {
    const r = a % b;
    a = b;
    b = r;
  }
  return a;
}

// Divide BOTH sides by the same gcd. gcd(0, q) = q, so 0/q becomes 0/1.
function printLowest(p, q, out) {
  const g = gcdOf(p, q);
  out.push(p / g + "/" + q / g);
}

const t = Number(data[0]);
const out = [];
let pos = 1;
for (let k = 0; k < t; k++) {
  const p = Number(data[pos]), q = Number(data[pos + 1]);
  pos += 2;
  printLowest(p, q, out);
}
process.stdout.write(out.join("\n") + "\n");
