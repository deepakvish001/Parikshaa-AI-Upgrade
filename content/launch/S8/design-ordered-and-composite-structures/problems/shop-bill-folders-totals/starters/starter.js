const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class BillFolders {
  save(path, amount) { return 0; }
  total(path) { return 0; }
  move(src, dst) { return 0; }
}

// read the input, solve, print
