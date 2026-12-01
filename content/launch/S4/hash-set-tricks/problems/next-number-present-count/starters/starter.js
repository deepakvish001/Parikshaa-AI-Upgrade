const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, then the n room numbers. Return how many
  // students have at least one student in room a[i] + 1.
  return 0;
}

process.stdout.write(String(solve(data)) + "\n");
