const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: q, then q pairs w u. Return the text to print:
  // for each reading, its signed value and the value of ~u kept to w bits.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
