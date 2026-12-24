const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function throughEach(s) {
  // TODO: your code here
  return new Array(s.length).fill(0);
}

// read the input, solve, print
