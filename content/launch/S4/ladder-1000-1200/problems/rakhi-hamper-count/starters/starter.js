const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, k, the n amounts per hamper, then the n
  // stock amounts. Return the largest number of complete hampers.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
