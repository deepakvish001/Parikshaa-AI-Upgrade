const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, then the string of 0s and 1s. Return the fewest
  // swaps of neighbouring wagons that put every 0 before every 1.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
