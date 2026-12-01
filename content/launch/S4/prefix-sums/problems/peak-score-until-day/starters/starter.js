const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function solve(data) {
  // TODO: data holds every token: n, q, the daily points, then q days r.
  // Return one answer per question: the highest running total among days 1..r.
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
