const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Turn a by k steps, to the left if d === "L" and to the right if d === "R", in place.
// k is a BigInt (it can be as big as 10^18). Change the array a itself.
function rotateHuge(a, k, d) {
  // TODO: your code here
}

let pos = 0;
let t = Number(data[pos++]);
const out = [];
while (t-- > 0) {
  const n = Number(data[pos++]);
  const k = BigInt(data[pos++]);
  const d = data[pos++];
  const a = [];
  for (let i = 0; i < n; i++) a.push(Number(data[pos++]));
  rotateHuge(a, k, d);
  out.push(a.join(" "));
}
process.stdout.write(out.join("\n") + "\n");
