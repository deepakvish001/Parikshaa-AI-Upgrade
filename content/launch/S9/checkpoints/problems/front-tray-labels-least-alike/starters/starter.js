const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// w is the list of labels. Return the smallest risk for m = 1..n.
function trayCosts(w) {
  // TODO: your code here
  return new Array(w.length).fill(0);
}

// read the input, solve, print
