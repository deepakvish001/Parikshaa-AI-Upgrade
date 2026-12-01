const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: m, C, then c and u for each kind. Return the
  // most kilos the tempo can carry. The total stays below 2^53, so a Number is exact.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
