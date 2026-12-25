const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return m + 1 pairs [best value, number of passes].
function bestPasses(m, zones, fare) {
  // TODO: your code here
  return Array.from({ length: m + 1 }, () => [0, 0]);
}

// read the input, solve, print
