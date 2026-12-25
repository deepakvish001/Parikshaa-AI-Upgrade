const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);


// farms holds [x, w] in joining order. Return [points, total]: the best point after each farm, and the sum
// of all the daily costs as a BigInt (it can pass 2^53).
function centreReport(a, b, farms) {
  // TODO: your code here
  return [[], 0n];
}

// read the input, solve, print
