const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

class RecentAverage {
  constructor(k) {}
  add(t) { return 0; }
}

// read the input, solve, print
