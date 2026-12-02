const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: read t, then n and s for each test (s needs 64 bits). For each test print n
  // different ticket numbers from 1 to 10^9 with total s, or -1 if there are none.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
