const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: q, then the q IDs x (use BigInt, x can pass 2^53).
  // Return the text to print: for each x, the index of its highest 1 bit and how many bits x needs.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
