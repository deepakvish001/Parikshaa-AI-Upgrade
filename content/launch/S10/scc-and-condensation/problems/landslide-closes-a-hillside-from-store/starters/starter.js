const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// edges holds [u, v]: a one-way track u to v. Return n numbers for villages 1..n.
function cutOff(n, edges) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
