const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);


// seeds is a list of [l, r], counted from 1. Return [length, blocks] for each.
function growSeeds(s, seeds) {
  // TODO: your code here
  return seeds.map(() => [0, 0]);
}

// read the input, solve, print
