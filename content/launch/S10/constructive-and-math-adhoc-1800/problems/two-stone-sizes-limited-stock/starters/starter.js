const d = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const mod = (x, m) => ((x % m) + m) % m;

function inverse(x, m) {
  // TODO: your helper
  return 0;
}

function stonesNeeded(a, b, p, s, loads) {
  // TODO: your code here
  return loads.map(() => -1);
}

// read the input, solve, print
