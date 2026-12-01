const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. 26 letters: an array of 26 counts works as a map.
function solve(data) {
  // TODO: return "count first" for the windows of data[0] that are jumbles of data[1]
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
