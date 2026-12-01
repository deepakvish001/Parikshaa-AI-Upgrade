const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, q, then a[1..n], then the q points.
  // Return the text to print: the position of the nearest stop to it (the smaller position on a tie), 1 per line.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
