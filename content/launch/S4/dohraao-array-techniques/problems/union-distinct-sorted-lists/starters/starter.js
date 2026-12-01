const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, m, then list A (n scores), then list B (m scores).
  // Return how many different scores appear in at least one of the 2 lists.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
