const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return how many ways to place the weights (right pan, dal pan or box) so that x grams of dal balance.
function countWays(w, x) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
const n = Number(data[0]);
const x = Number(data[1]);
const w = [];
for (let i = 0; i < n; i++) w.push(Number(data[2 + i]));
process.stdout.write(String(countWays(w, x)) + "\n");
