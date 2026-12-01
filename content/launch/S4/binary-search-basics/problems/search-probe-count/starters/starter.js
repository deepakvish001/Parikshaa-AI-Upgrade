const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, q, the n values, then the q queries.
  // Run the statement's template for each query and return the counts, one per line.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
