const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the bigger of x and y.
function maxOfTwo(x, y) {
  // TODO: your code here
  return 0;
}

// Return the biggest of a, b and c. Tip: use maxOfTwo twice.
function maxOfThree(a, b, c) {
  // TODO: your code here
  return 0;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const a = Number(data[1 + 3 * k]), b = Number(data[2 + 3 * k]), c = Number(data[3 + 3 * k]);
  out.push(String(maxOfThree(a, b, c)));
}
process.stdout.write(out.join("\n") + "\n");
