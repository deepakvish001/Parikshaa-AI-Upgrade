const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is n, n scores, m, m scores: return the merged line and the distinct line
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
