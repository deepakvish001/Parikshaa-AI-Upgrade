const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);


// windows[i] = [l, r] of a crystal. Return M and a string of n characters '0' and '1'.
function closableDays(n, windows) {
  // TODO: your code here
  return [0, "0".repeat(n)];
}

// read the input, solve, print
