const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: q, then the q states x (use BigInt, x can pass 2^53).
  // Return the text to print: for each x, the value of its lowest 1 bit and that bit's index.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
