const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const out = [];

// A void function: it adds one line to out (printed at the end) and returns nothing.
function printTime(m) {
  const hours = Math.floor(m / 60);
  const minutes = m % 60;
  if (minutes < 10) {
    out.push(hours + ":0" + minutes);
  } else {
    out.push(hours + ":" + minutes);
  }
}

const t = Number(data[0]);
for (let k = 1; k <= t; k++) {
  printTime(Number(data[k]));
}
process.stdout.write(out.join("\n") + "\n");
