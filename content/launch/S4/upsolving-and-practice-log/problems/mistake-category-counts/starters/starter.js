const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, then n times day, problem id, category.
  // Return the lines to print as 1 string.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
