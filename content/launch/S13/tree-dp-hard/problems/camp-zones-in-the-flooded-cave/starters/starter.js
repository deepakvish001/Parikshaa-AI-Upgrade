const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// up[i] for i = 2..n; floods has one array of caverns for each forecast. Return the answers.
function campZones(n, up, floods) {
  // TODO: your code here
  return floods.map(() => -1);
}

// read the input, solve, print
