const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: q, then q masks x. Return the text to print:
  // each mask with bit 0 and bit 1 swapped, bit 2 and bit 3 swapped, and so on.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
