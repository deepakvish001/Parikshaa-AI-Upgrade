const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, q, the n prices, then the q purses.
  // For each purse, find the largest price <= purse (or -1); return the answers, one per line.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
