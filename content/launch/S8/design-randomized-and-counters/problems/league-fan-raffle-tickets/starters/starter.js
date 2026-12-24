const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class FanRaffle {
  constructor() {}
  buy(fan) { return 0; }
  refund(fan) { return 0; }
  draw(r) { return -1; }
}

// read the input, solve, print
