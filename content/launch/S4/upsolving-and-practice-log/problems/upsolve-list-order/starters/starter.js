const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

function solve(data) {
  // TODO: data is every token of the input: t, then for each contest n, n difficulties and the
  // solved string. Return 1 line per contest: the upsolve list or "none".
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
