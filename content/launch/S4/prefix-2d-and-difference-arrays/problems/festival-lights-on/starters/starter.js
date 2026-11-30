const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, m, then m switches "l r". Return the line
  // to print: how many bulbs are on at the end.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
