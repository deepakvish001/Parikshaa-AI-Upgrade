const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is n, m, k, the n floor rows, then the k stencil rows: return 1 line with the count
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
