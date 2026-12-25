const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return, for each target rank, the fewest further lots needed, or -1.
function lotsNeeded(s, p, t, e, d, solved, pen, targets) {
  // TODO: your code here
  return targets.map(() => -1);
}

// read the input, solve, print
