const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the greatest common divisor of a and b.
function gcdOf(a, b) {
  // TODO: your code here
  return 1;
}

// Return the least common multiple of a and b. Tip: use gcdOf.
function lcmOf(a, b) {
  // TODO: your code here
  return 0;
}

// Return the lcm of all numbers 1, 2, ..., n. Tip: use lcmOf.
function lcmOneTo(n) {
  // TODO: your code here
  return 0;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  out.push(String(lcmOneTo(Number(data[1 + k]))));
}
process.stdout.write(out.join("\n") + "\n");
