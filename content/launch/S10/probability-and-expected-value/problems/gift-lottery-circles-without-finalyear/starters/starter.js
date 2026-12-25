const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const M = 998244353;
const mul = (a, b) => (((a * (b >>> 16)) % M) * 65536 + a * (b & 65535)) % M;

// to[i] and the students are numbered from 1; to[0] is unused.
function freeCircles(to, s) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
