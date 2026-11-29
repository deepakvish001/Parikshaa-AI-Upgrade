const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
let pos = 0;

// Return the fare for a ride of km kilometres:
// first 2 km: flat 30; km 3 to 10: 15 each; every km after 10: 12 each.
function fare(km) {
  // TODO: your code here
  return 0;
}

// One test case: read one ride, print its fare.
function solve(out) {
  const km = Number(data[pos++]);
  out.push(String(fare(km)));
}

const t = Number(data[pos++]);
const out = [];
for (let k = 0; k < t; k++) {
  solve(out);
}
process.stdout.write(out.join("\n") + "\n");
