const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the line to print.
function solve(data) {
  // TODO: data is n, then n pairs (name, points) for server A, then n pairs for server B
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
