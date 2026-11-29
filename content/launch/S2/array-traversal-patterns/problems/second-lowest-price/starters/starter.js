const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const NO_PRICE = Infinity; // bigger than every real price

// Return the second lowest DISTINCT price in a, or -1 if every price is the same.
function secondLowest(a) {
  // TODO: your code here
  return 0;
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
const answer = secondLowest(a);
process.stdout.write((answer === -1 ? "NONE" : String(answer)) + "\n");
