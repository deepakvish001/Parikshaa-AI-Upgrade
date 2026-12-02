const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: read t, then n for each test. For each test print 1 line: an order of 1..n
  // where every 2 neighbours differ by at least 2, or -1 if there is none.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
