const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

class LockerPlanner {
  add(x) { return [0, 0]; }
}

// read the input, solve, print
