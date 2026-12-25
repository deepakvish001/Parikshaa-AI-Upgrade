const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// up[i] is the office above office i, or 0; up is indexed 1..n. Return the first shared office, or 0.
function meetingOffice(up, a, b) {
  let x = a;
  let y = b;
  while (x !== y) {
    x = x ? up[x] : b;
    y = y ? up[y] : a;
  }
  return x;
}

const n = data[0];
const q = data[1];
const up = [0, ...data.slice(2, n + 2)];
const out = [];
for (let k = 0; k < q; k++) out.push(meetingOffice(up, data[n + 2 + 2 * k], data[n + 3 + 2 * k]));
console.log(out.join("\n"));
