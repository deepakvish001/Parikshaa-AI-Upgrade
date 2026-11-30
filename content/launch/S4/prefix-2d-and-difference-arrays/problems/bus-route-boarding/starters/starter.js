const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, m, then m groups "l r x". Return the line
  // to print: the load at stops 1..n, separated by spaces.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
