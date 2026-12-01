const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// One block of 8 berths, box 0 to box 7. PARTNER[p] is the box that faces box p.
const TYPES = ["LB", "MB", "UB", "LB", "MB", "UB", "SL", "SU"];
const PARTNER = [3, 4, 5, 0, 1, 2, 7, 6];

// Return the type of berth b (1..72), for example "LB".
function berthType(b) {
  // TODO: your code here
  return "LB";
}

// Return the number of the berth that faces berth b, in the same block of 8.
function facingBerth(b) {
  // TODO: your code here
  return 0;
}

const q = Number(data[0]);
const berths = new Array(q);
for (let i = 0; i < q; i++) berths[i] = Number(data[1 + i]);
const out = [];
for (let i = 0; i < q; i++) out.push(`${berthType(berths[i])} ${facingBerth(berths[i])}`);
process.stdout.write(out.join("\n") + "\n");
