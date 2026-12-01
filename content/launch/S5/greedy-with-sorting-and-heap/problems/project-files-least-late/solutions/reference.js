const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// One file at a time, from hour 0, no breaks. A file that ends at hour T is late by max(0, T - due).
// Exchange argument: the file with the earlier due hour should go first, so sort by due hour.
// Every value here stays below 2^53, so a Number is exact.
function leastLateness(hours, due) {
  const order = hours.map((_, i) => i).sort((x, y) => due[x] - due[y]);
  let clock = 0;
  let worst = 0;
  for (const i of order) {
    clock += hours[i];
    worst = Math.max(worst, clock - due[i]);
  }
  return worst;
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[pos++]);
  const hours = new Array(n);
  const due = new Array(n);
  for (let i = 0; i < n; i++) {
    hours[i] = Number(data[pos++]);
    due[i] = Number(data[pos++]);
  }
  out.push(String(leastLateness(hours, due)));
}
process.stdout.write(out.join("\n") + "\n");
