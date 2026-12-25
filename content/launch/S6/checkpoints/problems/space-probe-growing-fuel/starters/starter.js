const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// TODO: add the helpers you need

// f[i] is the fuel of planet i (index 0 unused); lanes are [u, v, d]; missions are [s, p].
function finalFuel(f, lanes, missions) {
  // TODO: your code here
  return missions.map(() => 0);
}

// read the input, solve, print
