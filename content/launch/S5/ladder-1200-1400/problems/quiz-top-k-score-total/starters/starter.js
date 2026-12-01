const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

class TopBoard {
  constructor(k) {
    this.k = k;
    // TODO: your fields here
  }
  // A score x is written on the board.
  add(x) {
    // TODO: your code here
  }
  // One score equal to x is taken off the board (it is always there).
  remove(x) {
    // TODO: your code here
  }
  // Return the sum of the k highest scores on the board (all of them if fewer than k).
  bestSum() {
    // TODO: your code here
    return 0;
  }
}

// read the input, solve, print
