const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: q, then q pairs a b (use BigInt, they can pass 2^53).
  // Return the text to print: for each pair, how many bits differ and the lowest differing bit (or -1).
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
