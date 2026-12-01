const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, q, the n heights, then q pairs l r.
  // Return an array with the effort of each query, in order.
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
