const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// bookings: [l, r] pairs; a session uses the net during [l, r), so a session may start when another ends.
function fewestCancels(bookings) {
  bookings.sort((x, y) => x[1] - y[1]);
  let freeAt = 0; // the net is free from this minute on
  let cancelled = 0;
  for (const [l, r] of bookings) {
    if (l >= freeAt) freeAt = r; // keep it
    else cancelled += 1; // clashes: cancel it
  }
  return cancelled;
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[pos++]);
  const bookings = [];
  for (let i = 0; i < n; i++, pos += 2) bookings.push([Number(data[pos]), Number(data[pos + 1])]);
  out.push(String(fewestCancels(bookings)));
}
process.stdout.write(out.join("\n") + "\n");
