const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

// Each round: take the two heaviest bags x >= y; if x == y both are gone,
// else a bag of x - y goes back. Return [rounds, weight of the last bag or 0].
function millBags(w) {
  // TODO: your code here
  return [0, 0];
}

// read the input, solve, print
