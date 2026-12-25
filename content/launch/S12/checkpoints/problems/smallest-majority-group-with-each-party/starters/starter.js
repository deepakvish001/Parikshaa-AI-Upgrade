const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return, for each party, the size of the smallest ruling group that has it.
function smallestGroups(seats) {
  // TODO: your code here
  return seats.map(() => 0);
}

// read the input, solve, print
