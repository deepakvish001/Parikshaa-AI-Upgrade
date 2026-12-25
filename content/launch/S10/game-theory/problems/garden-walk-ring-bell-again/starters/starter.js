const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// bell has '0' or '1' for spot i + 1; paths are [u, v]. Return a string of W, L, D.
function judgeSpots(n, bell, paths) {
  // TODO: your code here
  return "D".repeat(n);
}

// read the input, solve, print
