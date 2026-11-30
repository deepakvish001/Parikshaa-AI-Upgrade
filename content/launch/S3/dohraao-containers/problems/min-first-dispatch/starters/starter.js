const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. Return 1 line for every send: the id, or IDLE.
function solve(data) {
  // TODO: data is q, then the q commands (add id t, cancel id, send)
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
