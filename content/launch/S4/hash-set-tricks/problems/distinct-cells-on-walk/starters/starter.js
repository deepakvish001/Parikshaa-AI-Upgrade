const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0);

function solve(n, s) {
  // TODO: walk the route s of n letters from (0, 0) and return how many different
  // cells are visited, the start included.
  return 0;
}

process.stdout.write(String(solve(Number(data[0]), data[1])) + "\n");
