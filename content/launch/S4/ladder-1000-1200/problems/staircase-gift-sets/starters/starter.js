const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input. Return the text to print.
  // read n, b and the n prices, then print the most boxes in a staircase set
  // whose total price is at most b.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
