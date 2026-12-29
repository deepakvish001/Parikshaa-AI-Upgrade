class WaterTank {
  constructor(capacity) {} // TODO
  fill(litres) {
    return 0;
  }

  drain(litres) {
    return 0;
  }

  level() {
    return 0;
  }

  space() {
    return 0;
  }
}

// ---- The program around your classes. ----
function pour(source, target, litres) {
  const taken = source.drain(litres);
  const moved = target.fill(taken);
  source.fill(taken - moved);
  return moved;
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const tanks = new Map();
for (const row of rows.slice(1)) {
  const [command, name, ...rest] = row.trim().split(" ");
  const tank = tanks.get(name);
  if (command === "tank") tanks.set(name, new WaterTank(Number(rest[0])));
  else if (command === "fill") out.push(tank.fill(Number(rest[0])));
  else if (command === "drain") out.push(tank.drain(Number(rest[0])));
  else if (command === "pour") out.push(pour(tank, tanks.get(rest[0]), Number(rest[1])));
  else out.push(command === "level" ? tank.level() : tank.space());
}

console.log(out.join("\n"));
