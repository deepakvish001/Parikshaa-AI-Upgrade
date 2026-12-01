// A difference array of 1441 counters per hall. Start and end are inclusive; end < start splits
// the event at midnight. Clash blocks are maximal runs of minutes covered 2+ times, never wrapping
// past 23:59, printed by hall then start; then the busiest hall, the smallest on a tie. All values
// are small, so Number is exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const DAY = 1440;
const n = Number(data[0]);
const minuteOf = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
const two = (v) => (v < 10 ? "0" : "") + v;
const clockOf = (m) => two(Math.floor(m / 60)) + ":" + two(m % 60);
const halls = new Map();
function cover(diff, a, b) {
  diff[a] += 1;
  diff[b + 1] -= 1;
}
for (let i = 0; i < n; i++) {
  const h = Number(data[1 + 3 * i]);
  const s = minuteOf(data[2 + 3 * i]);
  const e = minuteOf(data[3 + 3 * i]);
  if (!halls.has(h)) halls.set(h, new Int32Array(DAY + 1));
  const diff = halls.get(h);
  if (s <= e) cover(diff, s, e);
  else {
    cover(diff, s, DAY - 1);
    cover(diff, 0, e);
  }
}
const blocks = [];
let bestHall = 0, bestBusy = -1;
const cnt = new Int32Array(DAY);
for (const h of [...halls.keys()].sort((a, b) => a - b)) {
  const diff = halls.get(h);
  let run = 0, busy = 0;
  for (let m = 0; m < DAY; m++) {
    run += diff[m];
    cnt[m] = run;
    if (run > 0) busy++;
  }
  for (let m = 0; m < DAY; m++) {
    if (cnt[m] < 2) continue;
    const first = m;
    while (m + 1 < DAY && cnt[m + 1] >= 2) m++;
    blocks.push(`${h} ${clockOf(first)} ${clockOf(m)}`);
  }
  if (busy > bestBusy) {
    bestHall = h;
    bestBusy = busy;
  }
}
const out = [String(blocks.length), ...blocks, `${bestHall} ${bestBusy}`];
process.stdout.write(out.join("\n") + "\n");
