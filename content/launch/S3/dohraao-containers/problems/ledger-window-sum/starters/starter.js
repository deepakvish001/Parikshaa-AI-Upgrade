const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. Return 1 line for every total: the sum on the screen.
function solve(data) {
  // TODO: data is q, k, then the q commands (pay x, undo, total)
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
