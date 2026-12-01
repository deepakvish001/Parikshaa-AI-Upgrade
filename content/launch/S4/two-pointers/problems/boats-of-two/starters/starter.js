const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, the limit, then the n weights. Return the
  // smallest number of boats (at most 2 people per boat, total weight <= the limit).
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
