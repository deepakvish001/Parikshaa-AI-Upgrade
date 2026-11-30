const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. Seats are only taken, never freed: a taken seat can point to
// the next seat on its right.
function solve(data) {
  // TODO: return the lines to print
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
