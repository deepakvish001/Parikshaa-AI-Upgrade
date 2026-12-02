const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const m = Number(data[0]);
// A mistake made on day x comes back on days x + 1, x + 3, x + 7 and x + 21.
const days = new Float64Array(4 * m);
for (let k = 0; k < m; k++) {
  const x = Number(data[1 + k]);
  days[4 * k] = x + 1;
  days[4 * k + 1] = x + 3;
  days[4 * k + 2] = x + 7;
  days[4 * k + 3] = x + 21;
}
days.sort(); // a typed array sorts by number, not as text
const out = [];
let day = days[0], cnt = 1;
for (let i = 1; i < days.length; i++) {
  if (days[i] === day) {
    cnt++;
  } else {
    out.push(day + " " + cnt);
    day = days[i];
    cnt = 1;
  }
}
out.push(day + " " + cnt);
process.stdout.write(out.length + "\n" + out.join("\n") + "\n");
