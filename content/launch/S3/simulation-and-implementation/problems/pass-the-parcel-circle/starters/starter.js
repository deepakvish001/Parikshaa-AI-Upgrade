const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is n, then n - 1 steps: the leaving order, then the last child
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
