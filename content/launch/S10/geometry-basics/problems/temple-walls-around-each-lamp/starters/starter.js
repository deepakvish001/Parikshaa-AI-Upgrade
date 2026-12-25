const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);


// Wall i has sizes[i] corners, listed one wall after another in x and y. Return one answer per place.
function wallsAround(sizes, x, y, px, py) {
  // TODO: your code here
  return px.map(() => 0);
}

// read the input, solve, print
