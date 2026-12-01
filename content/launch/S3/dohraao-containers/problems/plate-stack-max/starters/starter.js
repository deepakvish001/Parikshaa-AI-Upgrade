const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. Return 1 line per command: the heaviest plate or EMPTY.
function solve(data) {
  // TODO: data is q, then the commands: "+" and a weight, or "-"
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
