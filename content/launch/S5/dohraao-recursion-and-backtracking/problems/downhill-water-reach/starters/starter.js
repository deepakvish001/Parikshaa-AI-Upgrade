const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Tanks are 1..n; parent[v] is the tank above v in the pipe tree, 0 for the main tank.
// Return [the largest reach, the sum of all reaches]. The tree can be 10^5 tanks deep.
function waterReach(n, parent) {
  // TODO: your code here
  return [0, 0];
}

// read the input, solve, print
const n = Number(data[0]);
const parent = [0];
for (let v = 1; v <= n; v++) parent.push(Number(data[v]));
const [best, total] = waterReach(n, parent);
process.stdout.write(best + " " + total + "\n");
