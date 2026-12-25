const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i], length[i] belong to the line above pole i (i = 2..n). Return one total per list of poles.
function backupCable(n, parent, length, lists) {
  // TODO: your code here
  return lists.map(() => 0);
}

// read the input, solve, print
