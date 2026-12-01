const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: q, then the q numbers N (up to 10^18: use BigInt).
  // Return the text to print: the largest k for each N, 1 per line.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
