const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// tubes[i] is fitted on day i+1. Return the answer for every start day.
function firstDays(n, P, tubes) {
  // TODO: your code here
  return new Array(tubes.length).fill(-1);
}

// read the input, solve, print
