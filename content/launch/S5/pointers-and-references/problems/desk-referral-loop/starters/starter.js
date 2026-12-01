const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// nxt[i] is the desk that desk i sends you to; 0 means desk i stamps the form.
// Return the first desk you reach for the second time, or -1 if the visit ends at a stamp.
function firstRepeat(nxt, s) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
