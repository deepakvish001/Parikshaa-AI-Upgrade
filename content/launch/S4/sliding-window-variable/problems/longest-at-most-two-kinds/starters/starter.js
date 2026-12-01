const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(n, t) {
  // TODO: t[0..n-1] are the fruit types of the trees. Return the most trees in a row that use
  // at most 2 different types.
  return "";
}

const n = Number(data[0]);
process.stdout.write(String(solve(n, data.slice(1, 1 + n).map(Number))) + "\n");
