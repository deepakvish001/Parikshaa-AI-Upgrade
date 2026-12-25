const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);


// Arrays are 1-based (places 0 and 1 are not used); shares[v] is the list c_1..c_t. Return m numbers.
function bestHarvest(n, m, parent, toll, shares) {
  // TODO: your code here
  return new Array(m).fill(0);
}

// read the input, solve, print
