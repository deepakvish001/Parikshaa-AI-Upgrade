const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const MINUTES = 1440; // minutes 0..1439 in one day

// "HH:MM" -> minutes after midnight. "10:30" is 10 * 60 + 30 = 630, not 1030.
function toMinutes(text) {
  return Number(text.slice(0, 2)) * 60 + Number(text.slice(3, 5));
}

const n = Number(data[0]);
const diff = new Array(MINUTES + 1).fill(0);
for (let k = 0; k < n; k++) {
  diff[toMinutes(data[1 + 2 * k])] += 1;
  diff[toMinutes(data[2 + 2 * k])] -= 1;
}
let cur = 0, best = 0;
for (let m = 0; m < MINUTES; m++) {
  cur += diff[m];
  if (cur > best) best = cur;
}
process.stdout.write(best + "\n");
