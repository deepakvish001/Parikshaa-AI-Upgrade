const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Put plate x on top of the stack. Tip: let the top be the END of the array.
function pushPlate(s, x) {
  // TODO: your code here
}

// Take the top plate off and return its number as text, or "EMPTY".
function popPlate(s) {
  // TODO: your code here
  return "EMPTY";
}

// Return the number of the top plate as text without removing it, or "EMPTY".
function topPlate(s) {
  // TODO: your code here
  return "EMPTY";
}

const q = Number(data[0]);
const s = [];
const out = [];
let pos = 1;
for (let k = 0; k < q; k++) {
  const op = data[pos++];
  if (op === "push") pushPlate(s, Number(data[pos++]));
  else if (op === "pop") out.push(popPlate(s));
  else if (op === "top") out.push(topPlate(s));
  else out.push(String(s.length));
}
process.stdout.write(out.join("\n") + "\n");
