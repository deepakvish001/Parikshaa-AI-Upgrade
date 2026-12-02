const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // read t, then t strings of kite colours; for each one print the fewest
  // kites to remove so that no 2 colours left on display have the same count.
  // TODO
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
