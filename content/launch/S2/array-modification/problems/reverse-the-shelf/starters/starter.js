const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Reverse a in place: the last box comes first, the first box goes last.
// Change the array a itself: the code below prints a after the call.
function reverseShelf(a) {
  // TODO: your code here
}

let pos = 0;
let t = Number(data[pos++]);
const out = [];
while (t-- > 0) {
  const n = Number(data[pos++]);
  const a = [];
  for (let i = 0; i < n; i++) a.push(Number(data[pos++]));
  reverseShelf(a);
  out.push(a.join(" "));
}
process.stdout.write(out.join("\n") + "\n");
