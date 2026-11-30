const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the distance between markers x and y. It is never negative.
// Write the if yourself: do not use Math.abs().
function absDiff(x, y) {
  // TODO: your code here
  return 0;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const x = Number(data[1 + 2 * k]), y = Number(data[2 + 2 * k]);
  out.push(String(absDiff(x, y)));
}
process.stdout.write(out.join("\n") + "\n");
