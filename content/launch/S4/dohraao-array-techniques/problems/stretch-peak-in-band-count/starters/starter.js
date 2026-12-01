const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, L, R, then p[1..n]. Return how many stretches of
  // days have their highest price between L and R.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
