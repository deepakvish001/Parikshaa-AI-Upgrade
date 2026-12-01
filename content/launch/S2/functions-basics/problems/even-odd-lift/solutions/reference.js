const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Even means the remainder by 2 is 0. Compare with 0, never with 1:
// in JavaScript -3 % 2 is -1, but -4 % 2 is still 0.
function isEven(n) {
  return n % 2 === 0;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const floor = Number(data[1 + k]);
  out.push(isEven(floor) ? "EVEN" : "ODD");
}
process.stdout.write(out.join("\n") + "\n");
