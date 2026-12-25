function makeButtons(stops) {
  const buttons = [];
  for (let i = 0; i < stops.length; i++) {
    var times;
    times = 0;
    buttons.push(function () {
      times += 1;
      return i + 1 + " " + stops[i] + " " + times;
    });
  }
  return buttons;
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const q = Number(data[1]);
const buttons = makeButtons(data.slice(2, 2 + n));
const out = [];
for (let k = 0; k < q; k++) {
  const seat = Number(data[2 + n + k]);
  const press = buttons[seat - 1];
  out.push(press ? press() : "no button");
}
console.log(out.join("\n"));
