const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

const A = "a".charCodeAt(0);

// Return how many stops forward the bus goes from stop a to stop b (0 to 25), going round after z.
function forwardDistance(a, b) {
  // TODO: your code here
  return 0;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  out.push(forwardDistance(data[1 + 2 * k], data[2 + 2 * k]));
}
process.stdout.write(out.join("\n") + "\n");
