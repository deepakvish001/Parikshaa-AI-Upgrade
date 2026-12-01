const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is t, then for each notebook n m r and the n changes: 1 count per notebook
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
