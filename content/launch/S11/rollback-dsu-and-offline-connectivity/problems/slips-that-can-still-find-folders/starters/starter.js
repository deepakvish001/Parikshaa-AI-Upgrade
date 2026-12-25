const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// tubes[i] is taken out on day i+1 if i+1 <= d. Return d+1 counts.
function tallySlips(n, subject, amount, tubes, d) {
  // TODO: your code here
  return new Array(d + 1).fill(0);
}

// read the input, solve, print
