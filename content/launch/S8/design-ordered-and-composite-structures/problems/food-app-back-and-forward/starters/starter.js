const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class ScreenTrail {
  constructor(home) {}
  visit(page) { return 0; }
  back(steps) { return 0; }
  forward(steps) { return 0; }
}

// read the input, solve, print
