const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is q, then q questions D M Y d: 1 line "D M Y Weekday" per question
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
