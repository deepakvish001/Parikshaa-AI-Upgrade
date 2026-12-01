const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// val[i] and nxt[i] are the card number and the next node of node i; node 0 is null.
// head is the person at the counter, tail the last person in the line (0 when the line is empty).
let val = [0];
let nxt = [0];
let head = 0;
let tail = 0;

// Add card v at the end of the line.
function join(v) {
  // TODO: your code here
}

// Add card v at the front of the line.
function vip(v) {
  // TODO: your code here
}

// Remove the first person and return the card served, or 0 when the line is empty.
function serve() {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
