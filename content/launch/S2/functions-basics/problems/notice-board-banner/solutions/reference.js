const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const out = [];

// One row of w '#' characters, added to out (printed at the end).
function printFullRow(w) {
  let line = "";
  for (let i = 0; i < w; i++) line += "#";
  out.push(line);
}

// A wall '#', then w - 2 dots, then a wall '#'. A box 1 wide has only one '#'.
function printHollowRow(w) {
  if (w === 1) {
    out.push("#");
    return;
  }
  let line = "#";
  for (let i = 0; i < w - 2; i++) line += ".";
  out.push(line + "#");
}

function printBox(w, h) {
  printFullRow(w);
  for (let row = 2; row < h; row++) {
    printHollowRow(w);
  }
  if (h >= 2) {
    printFullRow(w);
  }
}

const t = Number(data[0]);
let pos = 1;
for (let k = 0; k < t; k++) {
  const w = Number(data[pos]), h = Number(data[pos + 1]);
  pos += 2;
  printBox(w, h);
}
process.stdout.write(out.join("\n") + "\n");
