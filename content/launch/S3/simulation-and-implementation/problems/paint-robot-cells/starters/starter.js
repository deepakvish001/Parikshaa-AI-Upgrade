const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is n, m, the start r and c, n rows of the courtyard, then the
  // commands: the number of painted tiles, then the final "row col"
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
