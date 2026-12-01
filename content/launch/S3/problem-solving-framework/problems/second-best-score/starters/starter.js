const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print: "NONE", or the second best score and its count.
function solve(data) {
  // TODO: data is n, then the n scores
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
