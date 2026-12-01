const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, K, then a[1..n]. Return the line to print:
  // the number of blocks of cards in a row whose product is strictly less than K.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
