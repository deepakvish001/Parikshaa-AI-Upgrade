const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, r, k, then n times id, rating, solved.
  // Return the lines to print as 1 string ("none" if nothing fits).
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
