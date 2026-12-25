const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// home[i] (i = 1..n) is where the sari on hook i belongs. Return an array of [i, j] swaps.
function planSwaps(n, home) {
  // TODO: your code here
  return [];
}

const n = data[0];
const home = [0, ...data.slice(1)];
// solve and print
