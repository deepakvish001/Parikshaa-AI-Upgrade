const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is n, then n daily results: the smallest gap and the first k on 1 line
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
