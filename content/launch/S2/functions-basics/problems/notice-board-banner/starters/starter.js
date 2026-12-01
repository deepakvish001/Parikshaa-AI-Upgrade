const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const out = [];

// "Print" one row of w '#' characters by adding it to out. out is printed at the end.
function printFullRow(w) {
  // TODO: your code here
}

// "Print" '#', then w - 2 dots, then '#'. If w is 1, it is only one '#'.
function printHollowRow(w) {
  // TODO: your code here
}

// Print the whole box: a full row on top, hollow rows in the middle,
// and a full row at the bottom (only if h is 2 or more).
function printBox(w, h) {
  // TODO: your code here
}

const t = Number(data[0]);
let pos = 1;
for (let k = 0; k < t; k++) {
  const w = Number(data[pos]), h = Number(data[pos + 1]);
  pos += 2;
  printBox(w, h);
}
process.stdout.write(out.join("\n") + "\n");
