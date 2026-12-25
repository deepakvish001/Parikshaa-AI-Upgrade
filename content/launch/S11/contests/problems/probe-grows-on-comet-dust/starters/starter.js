const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// missions[j] = [l, r, m]. Return [mass, caught] for every mission.
function probeRuns(a, missions) {
  // TODO: your code here
  return missions.map(() => [0, 0]);
}

// read the input, solve, print
