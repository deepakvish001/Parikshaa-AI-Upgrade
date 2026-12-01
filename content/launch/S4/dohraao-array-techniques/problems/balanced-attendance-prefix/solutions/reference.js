const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0);
const n = Number(data[0]);
const s = data[1];
// bal = (P so far) - (A so far). A leave day L changes nothing.
let bal = 0;
let count = 0;
for (let i = 0; i < n; i++) {
  const ch = s[i];
  if (ch === "P") bal++;
  else if (ch === "A") bal--;
  if (bal === 0) count++; // days 1..i+1 have as many P as A
}
process.stdout.write(count + "\n");
