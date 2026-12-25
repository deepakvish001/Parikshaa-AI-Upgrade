const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// s[i] is the substitute of product i (1..n); stock[i] is "1" or "0". Return n answers.
function finalItem(n, s, stock) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
