const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the number of 1 x 1 tiles on a square plot with side x.
// x is a BigInt (a plain number loses digits above about 9 * 10^15), so return a BigInt too.
function square(x) {
  // TODO: your code here
  return 0n;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const a = BigInt(data[1 + 2 * k]), b = BigInt(data[2 + 2 * k]);
  out.push(String(square(a) + square(b)));
}
process.stdout.write(out.join("\n") + "\n");
