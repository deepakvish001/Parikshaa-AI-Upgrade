const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return true if n is even, false if n is odd. n can be negative.
function isEven(n) {
  // TODO: your code here
  return false;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const floor = Number(data[1 + k]);
  out.push(isEven(floor) ? "EVEN" : "ODD");
}
process.stdout.write(out.join("\n") + "\n");
