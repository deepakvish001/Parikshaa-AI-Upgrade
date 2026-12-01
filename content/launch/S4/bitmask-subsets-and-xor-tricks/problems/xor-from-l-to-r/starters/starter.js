const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: q, then q pairs l r. The numbers go up to 10^18,
  // past 2^53, so use BigInt. Return the lines to print: l ^ (l + 1) ^ ... ^ r for each pair.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
