const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, then h[1..n]. Return the number of readings in
  // the longest stretch that strictly climbs and then strictly drops (0 if there is none).
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
