const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// shifts[i] = [a, b]: a guard covers minutes a .. b - 1. The night is minutes 0 .. T - 1.
// One extra guard covers D minutes in a row, starting at a whole minute x with 0 <= x <= T - D.
// Return the largest number of covered minutes.
function bestCover(shifts, T, D) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
