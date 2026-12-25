const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// lanes[c] is a list of pairs [t, w], front first. Return one value for each c.
function leastLosses(lanes) {
  // TODO: your code here
  return new Array(lanes.length).fill(0);
}

// read the input, solve, print
