const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// Players 1..n sit in a circle; score[p] is player p's score (score[0] is unused).
// Return n numbers: the round in which each player left, 0 if never.
// Hint: a circular doubly linked list (nxt[p], prv[p]); only the neighbours of the
// players who left can leave in the next round.
function knockoutRounds(n, score) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
