const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: q, then q masks m. Return the lines to print:
  // for each mask, the count of its submasks, then every submask in decreasing order (ending with 0).
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
