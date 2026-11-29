const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the hall (1-based) of this roll number. Every hall has s seats.
function hallOf(roll, s) {
  // TODO: your code here
  return 0;
}

// Return the seat (1-based) of this roll number inside its hall.
function seatOf(roll, s) {
  // TODO: your code here
  return 0;
}

const h = Number(data[0]), s = Number(data[1]);
const q = Number(data[2]);
const rolls = new Array(q);
for (let i = 0; i < q; i++) rolls[i] = Number(data[3 + i]);
const out = [];
for (let i = 0; i < q; i++) out.push(`${hallOf(rolls[i], s)} ${seatOf(rolls[i], s)}`);
process.stdout.write(out.join("\n") + "\n");
