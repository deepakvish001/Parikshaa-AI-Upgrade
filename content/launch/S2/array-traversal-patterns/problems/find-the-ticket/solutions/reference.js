const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Linear search from box 0. Stop at the FIRST match and give its position (box + 1).
function findTicket(a, x) {
  for (let i = 0; i < a.length; i++) {
    if (a[i] === x) return i + 1;
  }
  // Only after the loop: every box was checked and none matched.
  return -1;
}

let pos = 0;
const n = Number(data[pos++]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[pos++]);
const q = Number(data[pos++]);
const out = [];
for (let k = 0; k < q; k++) out.push(String(findTicket(a, Number(data[pos++]))));
process.stdout.write(out.join("\n") + "\n");
