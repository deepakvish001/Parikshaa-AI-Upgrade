const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

class PrizeLine {
  constructor(k) {}
  add(p) { return 0; }
}

// read the input, solve, print
