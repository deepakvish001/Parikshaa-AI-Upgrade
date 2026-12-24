const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class Belt {
  constructor(weights) { this.weights = weights; this.at = 0; }
  more() { return this.at < this.weights.length; }
  take() { return this.weights[this.at++]; }
}

class PeekingBelt {
  constructor(belt) {}
  peek() { return 0; }
  next() { return 0; }
  hasNext() { return false; }
}

// read the input, solve, print
