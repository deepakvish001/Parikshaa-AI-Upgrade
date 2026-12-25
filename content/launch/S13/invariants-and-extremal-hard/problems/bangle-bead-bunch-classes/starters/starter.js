const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);


// k[i] is the bunch size of colour i (from 1); a bangle is a list of [colour, count]. Return the answers.
function sameBangle(k, bangles) {
  // TODO: your code here
  return bangles.map(() => 0);
}

// read the input, solve, print
