const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return 1 line "steps digit" for every number.
function solve(data) {
  // TODO: data is q, then the q numbers (keep them as strings: 10^18 is past 2^53)
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
