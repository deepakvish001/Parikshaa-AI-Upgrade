const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token: x, q, then q pairs (operation, i). x can pass 2^53: use BigInt.
  // Return the q values of x, one after each operation, joined by newlines.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
