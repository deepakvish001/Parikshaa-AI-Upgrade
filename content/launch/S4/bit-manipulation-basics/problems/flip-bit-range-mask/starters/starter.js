const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: q, then q triples x l r (use BigInt, x can pass 2^53).
  // Return the text to print: for each query, x with bits l to r flipped.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
