const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is c, q, then the register lines ("A" t or "L" x t): 1 line per car, its second or -1
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
