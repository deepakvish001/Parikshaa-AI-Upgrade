const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is n, T, then the n prices (as strings)
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
