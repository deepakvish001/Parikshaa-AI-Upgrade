const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// flap[i * c + j] is the list of the box in row i, column j (from 0). Return c counts.
function parcelsAtBottom(r, c, top, flap) {
  // TODO: your code here
  return new Array(c).fill(0);
}

// read the input, solve, print
