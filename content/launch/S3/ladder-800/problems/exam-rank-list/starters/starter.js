const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is t, then for each list n and n records "roll x y": 1 line of roll numbers per list
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
