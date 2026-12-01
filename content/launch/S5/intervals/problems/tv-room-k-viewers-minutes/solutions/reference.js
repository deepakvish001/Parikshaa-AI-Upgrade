const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// views: [l, r] pairs; a student watches during [l, r). Returns [peak, crowded minutes].
function crowdReport(views, k) {
  // Each event is x * 2 + (0 for a leave, 1 for an arrival): at the same minute a leave sorts first.
  const events = new Float64Array(2 * views.length);
  for (let i = 0; i < views.length; i++) {
    events[2 * i] = views[i][0] * 2 + 1;
    events[2 * i + 1] = views[i][1] * 2;
  }
  events.sort();
  let active = 0;
  let peak = 0;
  let prev = 0;
  let crowded = 0;
  for (const e of events) {
    const x = Math.floor(e / 2);
    if (active >= k) crowded += x - prev;
    prev = x;
    active += e % 2 === 1 ? 1 : -1;
    if (active > peak) peak = active;
  }
  return [peak, crowded];
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[pos++]);
  const k = Number(data[pos++]);
  const views = [];
  for (let i = 0; i < n; i++, pos += 2) views.push([Number(data[pos]), Number(data[pos + 1])]);
  const [peak, crowded] = crowdReport(views, k);
  out.push(peak + " " + crowded);
}
process.stdout.write(out.join("\n") + "\n");
