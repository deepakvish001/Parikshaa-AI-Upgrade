const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// p[i] = minutes student i needs, s = minutes per turn. Students take turns in round robin, starting in order 0..n-1.
// Return an array: the minute when each student's washing is finished.
function finishTimes(p, s) {
  // TODO: your code here
  return new Array(p.length).fill(0);
}

// read the input, solve, print
