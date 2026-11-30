const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// roll - 1 students sit before this one; every full hall holds s of them.
function hallOf(roll, s) {
  return Math.floor((roll - 1) / s) + 1;
}

// Inside the hall, (roll - 1) % s students sit before this one.
function seatOf(roll, s) {
  return ((roll - 1) % s) + 1;
}

const h = Number(data[0]), s = Number(data[1]);
const q = Number(data[2]);
const rolls = new Array(q);
for (let i = 0; i < q; i++) rolls[i] = Number(data[3 + i]);
const out = [];
for (let i = 0; i < q; i++) out.push(`${hallOf(rolls[i], s)} ${seatOf(rolls[i], s)}`);
process.stdout.write(out.join("\n") + "\n");
