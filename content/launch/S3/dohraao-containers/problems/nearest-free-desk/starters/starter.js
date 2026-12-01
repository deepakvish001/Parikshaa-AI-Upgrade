const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. Return 1 line for every near: the nearest free desk, or NONE.
function solve(data) {
  // TODO: data is n, q, then q pairs (command, desk)
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
