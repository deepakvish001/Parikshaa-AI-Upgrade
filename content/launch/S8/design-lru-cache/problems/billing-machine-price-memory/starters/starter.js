const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class PriceMemory {
  constructor(space) {}
  save(item, price, size) { return 0; }
  lookUp(item) { return -1; }
}

// read the input, solve, print
