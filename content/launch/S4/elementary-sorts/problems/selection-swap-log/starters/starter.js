const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, then the n weights. Return the text to print:
  // one "i j" line per swap of selection sort, then the number of swaps.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
