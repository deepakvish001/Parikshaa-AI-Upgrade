const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the wait of every day, 0 if no refund ever comes.
function refundWait(price, c) {
  // TODO: your code here
  return new Array(price.length).fill(0);
}

// read the input, solve, print
