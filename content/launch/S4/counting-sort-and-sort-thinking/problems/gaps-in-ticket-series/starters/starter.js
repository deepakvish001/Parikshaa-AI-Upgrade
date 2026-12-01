const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, then the n tickets. Return the line to print:
  // the missing numbers in increasing order, or NONE.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
