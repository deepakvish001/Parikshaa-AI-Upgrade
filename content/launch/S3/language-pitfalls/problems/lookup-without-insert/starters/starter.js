const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is n, q, k, the n "word points" pairs, then the q query words
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
