const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class BoardSlips {
  constructor(capacity) {}
  lookUp(book) { return -1; }
  write(book, shelf) {}
}

// read the input, solve, print
