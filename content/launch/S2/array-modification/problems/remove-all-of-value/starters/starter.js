const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Remove every x from a in place: move the kept values to the front, in order,
// and return how many you kept. The code below prints that count and the first values of a.
function removeAll(a, x) {
  // TODO: your code here
  return 0;
}

const n = Number(data[0]);
const x = Number(data[1]);
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[2 + i]));
const m = removeAll(a, x);
process.stdout.write(m + "\n" + a.slice(0, m).join(" ") + "\n");
