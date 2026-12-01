const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Collect the numbers before the 0 marker. We do not know how many there are.
function readUntilZero(data) {
  const v = [];
  let pos = 0;
  while (true) {
    const x = Number(data[pos]);
    pos++;
    if (x === 0) break;
    v.push(x);
  }
  return v;
}

// A new list with the values of v, from the last to the first.
function reversedList(v) {
  const r = [];
  for (let i = v.length - 1; i >= 0; i--) {
    r.push(v[i]);
  }
  return r;
}

const v = readUntilZero(data);
const r = reversedList(v);
process.stdout.write(v.length + "\n" + r.join(" ") + "\n");
