const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: q, then the q numbers x.
  // Return the text to print: its integer cube root if x is a perfect cube, else NO, 1 per line.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
