const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// a is in non-decreasing order. Keep one copy of each value at the front of a, in order,
// and return how many you kept. The code below prints that count and the first values of a.
function removeDuplicates(a) {
  // TODO: your code here
  return 0;
}

const n = Number(data[0]);
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[1 + i]));
const m = removeDuplicates(a);
process.stdout.write(m + "\n" + a.slice(0, m).join(" ") + "\n");
