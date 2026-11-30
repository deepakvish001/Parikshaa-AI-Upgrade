const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, m, q, then the n rows of the hall map
  // ('.' free, '#' taken), then 4 numbers per block. Return the text to print:
  // the number of free seats of each block, one per line.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
