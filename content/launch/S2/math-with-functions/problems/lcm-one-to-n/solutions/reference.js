const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Euclid: gcd(a, b) = gcd(b, a % b), and gcd(a, 0) = a.
function gcdOf(a, b) {
  while (b !== 0) {
    const r = a % b;
    a = b;
    b = r;
  }
  return a;
}

// Divide first, then multiply. Every value stays at most lcm(1..40) = 5342931457063200,
// which is below 2^53, so a JavaScript Number holds it exactly.
function lcmOf(a, b) {
  return (a / gcdOf(a, b)) * b;
}

function lcmOneTo(n) {
  let ans = 1;
  for (let i = 2; i <= n; i++) ans = lcmOf(ans, i);
  return ans;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  out.push(String(lcmOneTo(Number(data[1 + k]))));
}
process.stdout.write(out.join("\n") + "\n");
