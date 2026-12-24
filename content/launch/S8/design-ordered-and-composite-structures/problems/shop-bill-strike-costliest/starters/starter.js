const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class BillPad {
  add(price) { return 0; }
  undo() { return 0; }
  strikeCostliest() { return 0; }
}

// read the input, solve, print
