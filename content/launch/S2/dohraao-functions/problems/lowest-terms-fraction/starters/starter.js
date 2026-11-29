const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the gcd of a and b with Euclid's rule.
function gcdOf(a, b) {
  // TODO: your code here
  return 1;
}

// Push the fraction p/q in lowest terms to out, as the text "p/q".
// Tip: divide both sides by gcdOf(p, q).
function printLowest(p, q, out) {
  // TODO: your code here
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
