const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: the line s, then k. Return the line to print:
  // the most vowels in k letters in a row and the first position where such a piece starts.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
