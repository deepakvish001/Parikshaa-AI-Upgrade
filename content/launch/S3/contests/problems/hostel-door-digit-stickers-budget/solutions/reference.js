const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function labelRooms(first, s) {
  let edge = 10, digits = 1, room = first, count = 0;
  while (edge <= first) {
    edge *= 10;
    digits++;
  }
  while (true) {
    const fit = Math.floor(s / digits);
    const whole = fit >= edge - room;
    const take = whole ? edge - room : fit;
    count += take;
    s -= take * digits;
    if (!whole) return [count, s];
    room = edge;
    edge *= 10;
    digits++;
  }
}

const out = [];
for (let i = 0; i < data[0]; i++) out.push(labelRooms(data[1 + 2 * i], data[2 + 2 * i]).join(" "));
console.log(out.join("\n"));
