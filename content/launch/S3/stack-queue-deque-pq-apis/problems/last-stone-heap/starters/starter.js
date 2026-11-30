const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. Return [last weight or 0, number of rounds].
function solve(data) {
  // TODO: data is n, then the n weights
  return [0, 0];
}

process.stdout.write(solve(data).join(" ") + "\n");
