const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, then n feature masks. Return the line to print:
  // the AND of all masks, the OR of all masks, and how many features exactly 1 user has.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
