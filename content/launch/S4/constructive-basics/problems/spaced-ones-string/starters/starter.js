const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: read t, then n and k for each test. For each test print a row of n characters 0/1
  // with exactly k ones and no 2 ones side by side, or -1 if there is none.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
