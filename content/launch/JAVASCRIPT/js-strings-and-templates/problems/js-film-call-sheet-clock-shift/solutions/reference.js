const data = require("fs").readFileSync(0, "utf8").split("\n");
function shiftTimes(note, d) {
  return note.replace(/(\d\d):(\d\d)/g, (whole, h, m) => {
    const x = (((Number(h) * 60 + Number(m) + d) % 1440) + 1440) % 1440;
    const two = (v) => String(v).padStart(2, "0");
    return `${two(Math.floor(x / 60))}:${two(x % 60)}`;
  });
}

const t = Number(data[0]);
const out = [];
for (let i = 1; i <= t; i++) {
  const gap = data[i].indexOf(" ");
  out.push(shiftTimes(data[i].slice(gap + 1), Number(data[i].slice(0, gap))));
}
console.log(out.join("\n"));
