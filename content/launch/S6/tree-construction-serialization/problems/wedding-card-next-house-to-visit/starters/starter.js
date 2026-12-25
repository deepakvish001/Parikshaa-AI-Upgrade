const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the next house after house 1, house 2, ..., house n.
function nextHouses(n, left, right) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
