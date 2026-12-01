const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// Friends 1..n sit in a circle. chits[i] is the number counted in round i + 1.
// Return the friends in the order they leave (the last one is the winner).
// Hint: a circular doubly linked list (nxt[p], prv[p]) lets you walk both ways.
function leaveOrder(n, chits) {
  // TODO: your code here
  return [];
}

// read the input, solve, print
