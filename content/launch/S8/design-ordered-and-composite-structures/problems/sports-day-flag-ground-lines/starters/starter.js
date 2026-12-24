const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class FlagGround {
  constructor(n) {}
  place(row, col, team) { return 0; }
  lift(row, col) { return 0; }
}

// read the input, solve, print
