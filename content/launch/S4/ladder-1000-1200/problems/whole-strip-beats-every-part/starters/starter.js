const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: read t; for each strip read n and the n profits.
  // Print YES if the whole strip earns strictly more than every other block of plots, else NO.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
