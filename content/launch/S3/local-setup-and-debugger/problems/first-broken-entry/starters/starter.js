const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. A plain array's default sort compares numbers as text.
function solve(data) {
  // TODO: return the output lines: the verdict, the number of open accounts, then 1 line
  // "x balance" per account, in increasing order of x
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
