const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const out = [];

// "Print" m minutes as H:MM by adding one line to out, for example 65 -> 1:05.
// out is printed at the end. This function returns nothing.
function printTime(m) {
  // TODO: your code here
}

const t = Number(data[0]);
for (let k = 1; k <= t; k++) {
  printTime(Number(data[k]));
}
process.stdout.write(out.join("\n") + "\n");
