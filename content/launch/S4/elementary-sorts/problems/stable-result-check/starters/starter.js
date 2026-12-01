const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, then n pairs "code name", then the claimed
  // order p[1..n]. Return YES, NO NOT_SORTED or NO NOT_STABLE.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
