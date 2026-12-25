const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p holds the pages of book 0, copies[j - 1] = [f, x, v] of book j. Return the book numbers in order.
function shelfOrder(p, copies) {
  // TODO: your code here
  return [0, ...copies.map(() => 0)];
}

// read the input, solve, print
