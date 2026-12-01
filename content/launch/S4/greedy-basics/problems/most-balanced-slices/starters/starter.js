const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, then the tape. Return the 2 lines to print:
  // the number of pieces, then the length of each piece.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
