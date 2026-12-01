const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is t, then for each recording n and s: 1 line YES or NO per recording
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
