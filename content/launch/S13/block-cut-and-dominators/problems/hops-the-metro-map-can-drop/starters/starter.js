const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let at = 0;
const next = () => data[at++];

// lines[i] lists the stations of line i, walkways is a list of [u, v]. Return the count.
function spareHops(n, lines, walkways) {
  // TODO: your code here
  return -1;
}

// read the input, solve, print
