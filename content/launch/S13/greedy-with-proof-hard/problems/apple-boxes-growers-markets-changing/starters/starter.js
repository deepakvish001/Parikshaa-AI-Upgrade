const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// changes holds [t, x] as in the input, x from 1. Return the q + 1 answers.
function mostBoxes(w, growers, markets, changes) {
  // TODO: your code here
  return new Array(changes.length + 1).fill(0);
}

// read the input, solve, print
