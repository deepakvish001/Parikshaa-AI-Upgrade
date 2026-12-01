const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is t, then for each class n, k and n scores: 1 line with the number of pairs per class
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
