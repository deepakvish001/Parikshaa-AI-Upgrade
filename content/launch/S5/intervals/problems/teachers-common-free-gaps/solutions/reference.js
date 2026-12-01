const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// busy: every busy period [l, r] of every teacher, in one list. A minute is free for the meeting
// only if no teacher is busy then.
function freeWindows(dayStart, dayEnd, busy) {
  busy.sort((x, y) => (x[0] !== y[0] ? x[0] - y[0] : x[1] - y[1]));
  const res = [];
  let cur = dayStart; // every minute in [dayStart, cur) is already known to be busy
  for (const [l, r] of busy) {
    if (l > cur && cur < dayEnd) res.push([cur, Math.min(l, dayEnd)]);
    cur = Math.max(cur, r);
  }
  if (cur < dayEnd) res.push([cur, dayEnd]);
  return res;
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let q = 0; q < t; q++) {
  const k = Number(data[pos++]);
  const dayStart = Number(data[pos++]);
  const dayEnd = Number(data[pos++]);
  const busy = [];
  for (let i = 0; i < k; i++) {
    const c = Number(data[pos++]);
    for (let j = 0; j < c; j++, pos += 2) busy.push([Number(data[pos]), Number(data[pos + 1])]);
  }
  const res = freeWindows(dayStart, dayEnd, busy);
  out.push(String(res.length));
  for (const [a, b] of res) out.push(a + " " + b);
}
process.stdout.write(out.join("\n") + "\n");
