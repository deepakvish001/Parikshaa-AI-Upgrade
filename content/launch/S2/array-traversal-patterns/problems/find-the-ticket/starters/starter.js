const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the position (1 for box 0, 2 for box 1, ...) of the FIRST coupon in a
// with number x, or -1 if no coupon has it.
function findTicket(a, x) {
  // TODO: your code here
  return 0;
}

let pos = 0;
const n = Number(data[pos++]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[pos++]);
const q = Number(data[pos++]);
const out = [];
for (let k = 0; k < q; k++) out.push(String(findTicket(a, Number(data[pos++]))));
process.stdout.write(out.join("\n") + "\n");
