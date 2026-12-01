const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Guard gs[k] is on duty from minute ls[k] until minute rs[k]. Return [total time with
// exactly one guard on duty, the guard with the most such time (smallest number on a tie,
// -1 if nobody), that time, the longest unbroken stretch of one guard alone].
function soloDuty(gs, ls, rs) {
  // TODO: your code here
  return [0, 0, 0, 0];
}

// read the input, solve, print
