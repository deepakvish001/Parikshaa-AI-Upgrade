const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: a, b, q, then the q targets T.
  // Return the text to print: the first whole second t >= 0 with a * t * t + b * t >= T, 1 per line.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
