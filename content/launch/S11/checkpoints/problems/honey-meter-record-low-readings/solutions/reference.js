const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function recordLows(N, m, a, b) {
  let reading = b;
  let day = 0;
  let total = 1;
  let down = (m - a) % m;
  let downDays = 1;
  let up = m;
  let upDays = 0;
  while (reading && down) {
    if (down <= reading) {
      const times = Math.min(Math.floor(reading / down), Math.floor((N - 1 - day) / downDays));
      if (times === 0) break;
      day += times * downDays;
      reading -= times * down;
      total += times;
    } else if (down > up) {
      const times = Math.min(Math.floor((down - reading + up - 1) / up), Math.floor((down - 1) / up));
      down -= times * up;
      downDays += times * upDays;
    } else {
      const times = Math.floor((up - 1) / down);
      if (times === 0) break;
      up -= times * down;
      upDays += times * downDays;
    }
  }
  return [total, day];
}

const out = [];
for (let i = 0; i < data[0]; i++) out.push(recordLows(data[4 * i + 1], data[4 * i + 2], data[4 * i + 3], data[4 * i + 4]).join(" "));
console.log(out.join("\n"));
