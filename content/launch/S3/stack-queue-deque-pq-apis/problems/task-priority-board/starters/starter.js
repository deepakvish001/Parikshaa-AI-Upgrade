const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. Return 1 line per next: a name or IDLE.
function solve(data) {
  // TODO: data is q, then q operations: "add" name p time, or "next"
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
