const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. Highest score wins; on equal scores the smaller name wins.
function solve(data) {
  // TODO: return the lines to print (one line: "name score")
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
