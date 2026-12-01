const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// a is the caller's array, so writing a[i] changes it.
function rotateLeftOnce(a) {
  const first = a[0];
  for (let i = 0; i + 1 < a.length; i++) a[i] = a[i + 1];
  a[a.length - 1] = first;
}

const n = Number(data[0]);
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[1 + i]));
rotateLeftOnce(a);
process.stdout.write(a.join(" ") + "\n");
