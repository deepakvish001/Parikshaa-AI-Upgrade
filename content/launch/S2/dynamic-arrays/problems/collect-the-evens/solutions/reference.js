const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A NEW list with the even values of v, in the same order. v is not changed.
function collectEvens(v) {
  const evens = [];
  for (let i = 0; i < v.length; i++) {
    const x = v[i];
    if (x % 2 !== 0) continue;
    evens.push(x);
  }
  return evens;
}

const n = Number(data[0]);
const v = [];
for (let i = 0; i < n; i++) v.push(Number(data[1 + i]));
const evens = collectEvens(v);
process.stdout.write(evens.length + "\n" + evens.join(" ") + "\n");
