const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, q, then the n points (x y), then the q queries (x y).
  // Return the text to print: YES or NO for each query, 1 per line.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
