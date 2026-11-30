const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

let rings = 0; // declared outside every function: all of them can see it

// A new day starts: the counter goes back to 0.
function newDay() {
  rings = 0;
}

// Called once for every vehicle.
function ring(speed, limit) {
  if (speed > limit) rings++;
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
