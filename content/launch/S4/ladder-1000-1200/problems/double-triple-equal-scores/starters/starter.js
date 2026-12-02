const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, then the n scores. Return the fewest boosters
  // that make all scores equal, or -1 if that is impossible.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
