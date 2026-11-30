const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const MAXV = 1000000;
const cnt = new Int32Array(MAXV + 1);

// Walk the scans in order. The first roll whose box reaches 2 is scanned for the
// second time before any other roll is, so it is the answer.
function firstRepeated(rolls) {
  for (let i = 0; i < rolls.length; i++) {
    const x = rolls[i];
    cnt[x]++;
    if (cnt[x] === 2) return x;
  }
  return -1;
}

const n = Number(data[0]);
const rolls = new Array(n);
for (let i = 0; i < n; i++) rolls[i] = Number(data[1 + i]);
process.stdout.write(firstRepeated(rolls) + "\n");
