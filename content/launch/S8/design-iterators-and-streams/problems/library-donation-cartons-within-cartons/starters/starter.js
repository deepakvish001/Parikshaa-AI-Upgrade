const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// rows[j] is the row of carton j; rows[0] is not used.
class CartonReader {
  constructor(rows) {}
  hasNext() { return false; }
  next() { return 0; }
  skip() { return 0; }
}

// read the input, solve, print
