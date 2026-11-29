const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// One block of 8 berths, box 0 to box 7. PARTNER[p] is the box that faces box p.
const TYPES = ["LB", "MB", "UB", "LB", "MB", "UB", "SL", "SU"];
const PARTNER = [3, 4, 5, 0, 1, 2, 7, 6];

function berthType(b) {
  return TYPES[(b - 1) % 8];
}

function facingBerth(b) {
  const pos = (b - 1) % 8;
  return b - pos + PARTNER[pos];
}

const q = Number(data[0]);
const berths = new Array(q);
for (let i = 0; i < q; i++) berths[i] = Number(data[1 + i]);
const out = [];
for (let i = 0; i < q; i++) out.push(`${berthType(berths[i])} ${facingBerth(berths[i])}`);
process.stdout.write(out.join("\n") + "\n");
