const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, m, k, then l r for each painter. Return the
  // number of planks that got at least k coats.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
