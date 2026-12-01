const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Add every value of b, in order, to the end of a. Change the array a itself.
function appendAll(a, b) {
  // TODO: your code here
}

let pos = 0;
const n = Number(data[pos++]);
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[pos++]));
const m = Number(data[pos++]);
const b = [];
for (let i = 0; i < m; i++) b.push(Number(data[pos++]));
appendAll(a, b);
process.stdout.write(a.length + "\n" + a.join(" ") + "\n");
