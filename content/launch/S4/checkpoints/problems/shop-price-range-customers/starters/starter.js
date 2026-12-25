const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);


// asks holds [low, high]. Return one count for each.
function countInRange(price, asks) {
  // TODO: your code here
  return asks.map(() => 0);
}

// read the input, solve, print
