const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return a NEW array with the even values of v, in the same order.
function collectEvens(v) {
  const evens = [];
  // TODO: your code here
  return evens;
}

const n = Number(data[0]);
const v = [];
for (let i = 0; i < n; i++) v.push(Number(data[1 + i]));
const evens = collectEvens(v);
process.stdout.write(evens.length + "\n" + evens.join(" ") + "\n");
