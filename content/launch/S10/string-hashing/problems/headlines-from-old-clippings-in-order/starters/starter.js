const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// headlines[i] is a list of [l, r] pairs. Return the headline numbers in sorted order.
function sortHeadlines(page, headlines) {
  // TODO: your code here
  return headlines.map((_, i) => i + 1);
}

// read the input, solve, print
