const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const MAXV = 1000000;
const cnt = new Int32Array(MAXV + 1);

// Return the first roll number (in scan order) that is scanned for the second time,
// or -1 if no roll number is scanned twice.
function firstRepeated(rolls) {
  // TODO: your code here
  return 0;
}

const n = Number(data[0]);
const rolls = new Array(n);
for (let i = 0; i < n; i++) rolls[i] = Number(data[1 + i]);
process.stdout.write(firstRepeated(rolls) + "\n");
