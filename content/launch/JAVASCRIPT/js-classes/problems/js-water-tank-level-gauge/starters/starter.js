const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Write the class Tank here: constructor(cap) and the accessors level, free, percent, changes.
class Tank {
  constructor(cap) {}
}

let p = 0;
const next = () => data[p++];
const cap = Number(next());
const q = Number(next());
const tank = new Tank(cap);
const out = [];
for (let t = 0; t < q; t++) {
  const cmd = next();
  const v = Number(next());
  if (cmd === "set") tank.level = v;
  else if (cmd === "pour") tank.level += v;
  else if (cmd === "free") tank.free = v;
  else tank.percent = v;
  out.push([tank.level, tank.free, tank.percent, tank.changes].join(" "));
}
console.log(out.join("\n"));
