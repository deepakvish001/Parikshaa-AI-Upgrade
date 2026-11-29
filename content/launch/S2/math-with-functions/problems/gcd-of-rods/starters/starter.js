const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the gcd of a and b with Euclid: gcd(a, b) = gcd(b, a % b), gcd(a, 0) = a.
function gcdOf(a, b) {
  // TODO: your code here
  return 0;
}

const n = Number(data[0]);
let g = 0; // the gcd of the rods read so far
for (let k = 0; k < n; k++) {
  const length = Number(data[1 + k]);
  // TODO: update g with this rod, using gcdOf
}
process.stdout.write(String(g) + "\n");
