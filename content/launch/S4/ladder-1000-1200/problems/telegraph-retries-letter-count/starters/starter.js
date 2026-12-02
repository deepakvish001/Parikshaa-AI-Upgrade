const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: read t; for each message read n, m, the word s and the m stop positions p.
  // Print 26 numbers on 1 line: how many times each letter a to z was tapped.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
