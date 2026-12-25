const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// card holds n numbers. Return [picks, finalRow].
function settleCards(n, card) {
  // TODO: your code here
  return [0, card];
}

// read the input, solve, print
