const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return 1 line for every query.
function solve(data) {
  // TODO: data is q, then the queries ("1 x" or "2")
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
