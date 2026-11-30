const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function solve(data) {
  // TODO: data holds n, q, the n stall values, then q pairs s k. Return one answer per query.
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
