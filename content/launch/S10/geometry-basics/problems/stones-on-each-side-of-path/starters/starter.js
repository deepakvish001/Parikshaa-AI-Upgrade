const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);


// The posts are anticlockwise. Return [left1, right1, left2, right2, ...].
function countSides(x, y, ax, ay, bx, by) {
  // TODO: your code here
  return new Array(2 * ax.length).fill(0);
}

// read the input, solve, print
