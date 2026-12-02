const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: t, then for each test n, k and the n loads.
  // Return the text to print: YES or NO for each test, 1 per line.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
