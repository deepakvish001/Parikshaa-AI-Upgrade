const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return a new array: every even value of a in its old order, then every odd value
// in its old order. The code below prints the array you return.
function evensFirst(a) {
  const n = a.length;
  const b = new Array(n).fill(0);
  // TODO: your code here
  return b;
}

const n = Number(data[0]);
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[1 + i]));
const b = evensFirst(a);
process.stdout.write(b.join(" ") + "\n");
