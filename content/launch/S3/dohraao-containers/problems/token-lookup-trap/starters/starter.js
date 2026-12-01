const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. A search through an array for every command is too slow.
function solve(data) {
  // TODO: return 1 line for every take, ask and kinds
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
