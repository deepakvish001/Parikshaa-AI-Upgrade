const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. A Map can keep the last position of each song.
function solve(data) {
  // TODO: return "length start" for the longest stretch with no repeated song
  return "0 0";
}

process.stdout.write(String(solve(data)) + "\n");
