const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

// Return [trains that waited, total minutes of waiting].
// Both lists are sorted. On a tie the main-line train goes first.
function platformWaits(mainTimes, branchTimes, a, b) {
  // TODO: your code here
  return [0, 0];
}

// read the input, solve, print
