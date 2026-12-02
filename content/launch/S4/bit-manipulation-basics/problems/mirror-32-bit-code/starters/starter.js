const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: q, then q codes x. Return the text to print:
  // each code with its 32 bits in reverse order (bit i goes to bit 31 - i).
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
