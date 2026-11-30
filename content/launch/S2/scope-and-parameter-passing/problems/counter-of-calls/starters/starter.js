const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

let rings = 0; // declared outside every function: all of them can see it

// A new day starts: set rings back to 0.
function newDay() {
  // TODO: your code here
}

// Called once for every vehicle. Add 1 to rings when speed is above limit.
function ring(speed, limit) {
  // TODO: your code here
}

const t = Number(data[0]);
let pos = 1;
const out = [];
for (let d = 0; d < t; d++) {
  const n = Number(data[pos]), limit = Number(data[pos + 1]);
  pos += 2;
  newDay();
  for (let i = 0; i < n; i++) ring(Number(data[pos + i]), limit);
  pos += n;
  out.push(String(rings));
}
process.stdout.write(out.join("\n") + "\n");
