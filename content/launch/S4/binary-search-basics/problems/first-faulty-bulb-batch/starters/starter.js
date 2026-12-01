const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: t, then for each case n and the G/B string.
  // For each case, find the 1-based index of the first B (or -1); return the answers, one per line.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
