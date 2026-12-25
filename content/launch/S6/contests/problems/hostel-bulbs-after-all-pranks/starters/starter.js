const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// parent[i] is the room that feeds room i, for i = 2..n. Room i is lights[i - 1].
function finalLights(n, parent, lights, pressed) {
  // TODO: your code here
  return lights;
}

// read the input, solve, print
