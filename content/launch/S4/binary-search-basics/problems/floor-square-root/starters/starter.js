const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: q, then the q numbers x.
  // Return the text to print: the side of the biggest full square of diyas (the largest r with r * r <= x), 1 per line.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
