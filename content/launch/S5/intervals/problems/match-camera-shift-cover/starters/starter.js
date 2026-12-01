const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the fewest shifts whose union covers every moment from minute 0 to minute T,
// or -1 if some moment has no camera. A shift [l, r] films from minute l until minute r.
function fewestCameras(shifts, T) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
