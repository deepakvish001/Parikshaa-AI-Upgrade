const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input. Return the text to print.
  // read t; for each test case read n, k and the n rates, then print the number
  // of calm runs of k + 1 days.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
