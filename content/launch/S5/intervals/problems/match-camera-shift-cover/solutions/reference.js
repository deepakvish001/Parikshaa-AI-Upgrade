const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Greedy: sort by start. [0, cur) is already covered. Among the shifts that start at or
// before cur (touching is a smooth handover), take the one that reaches farthest.
function fewestCameras(shifts, T) {
  shifts.sort((x, y) => x[0] - y[0]);
  const n = shifts.length;
  let cur = 0, count = 0, i = 0;
  while (cur < T) {
    let reach = cur;
    while (i < n && shifts[i][0] <= cur) {
      reach = Math.max(reach, shifts[i][1]);
      i++;
    }
    if (reach === cur) return -1;
    cur = reach;
    count++;
  }
  return count;
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[pos++]), T = Number(data[pos++]);
  const shifts = [];
  for (let k = 0; k < n; k++) {
    shifts.push([Number(data[pos]), Number(data[pos + 1])]);
    pos += 2;
  }
  out.push(String(fewestCameras(shifts, T)));
}
process.stdout.write(out.join("\n") + "\n");
