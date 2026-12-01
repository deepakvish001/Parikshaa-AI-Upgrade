const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is q, then the q commands: 1 line per command
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
