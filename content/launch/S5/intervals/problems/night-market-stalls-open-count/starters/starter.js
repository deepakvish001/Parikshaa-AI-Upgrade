const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// ls[k], rs[k]: stall k is open from moment ls[k] until moment rs[k].
// Return, for every moment p, how many stalls are open at p.
function stallsOpen(ls, rs, moments) {
  // TODO: your code here
  return moments.map(() => 0);
}

// read the input, solve, print
