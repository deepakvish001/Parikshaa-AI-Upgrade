const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Distance between markers x and y: the bigger one minus the smaller one.
// JavaScript numbers hold 4 * 10^9 exactly, so no overflow here.
function absDiff(x, y) {
  let d;
  if (x > y) {
    d = x - y;
  } else {
    d = y - x;
  }
  return d;
}

const t = Number(data[0]);
const out = [];
let pos = 1;
for (let k = 0; k < t; k++) {
  const x = Number(data[pos]), y = Number(data[pos + 1]);
  pos += 2;
  out.push(String(absDiff(x, y)));
}
process.stdout.write(out.join("\n") + "\n");
