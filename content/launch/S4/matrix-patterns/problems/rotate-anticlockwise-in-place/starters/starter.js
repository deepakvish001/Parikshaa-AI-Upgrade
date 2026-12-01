const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, then the n x n tile codes row by row.
  // Turn the pattern a quarter turn to the left and return the text to print, 1 row per line.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
