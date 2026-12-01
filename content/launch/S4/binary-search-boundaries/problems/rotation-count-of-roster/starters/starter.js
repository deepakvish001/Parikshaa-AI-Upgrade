const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: T, then for each chart n and the n numbers. Return the text to print:
  // for each chart, the number of turns k on its own line.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
