const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
let pos = 0;

function fare(km) {
  let cost;
  // Slab 1: the first 2 km cost a flat 30.
  if (km <= 2) {
    cost = 30;
  // Slab 2: km 3 to 10 cost 15 each, on top of the 30.
  } else if (km <= 10) {
    cost = 30 + (km - 2) * 15;
  // Slab 3: the first 10 km cost 30 + 8 * 15 = 150, then 12 for each km after 10.
  } else {
    cost = 30 + 8 * 15 + (km - 10) * 12;
  }
  return cost;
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
