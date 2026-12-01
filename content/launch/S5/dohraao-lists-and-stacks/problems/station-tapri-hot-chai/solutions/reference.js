const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The glasses wait in a queue in the order they were made: glasses[head..] are still on the tray,
// the oldest at index head. A glass made at minute g is hot at minute t when t - g <= h.
const glasses = [];
let head = 0;
let h = 0;

function glassReady(t) {
  glasses.push(t);
}

function serveCustomer(t) {
  // Throw away cold glasses from the front; each glass is thrown away at most once.
  while (head < glasses.length && t - glasses[head] > h) head++;
  if (head === glasses.length) return -1; // no hot glass on the tray
  return glasses[head++]; // the oldest glass that is still hot
}

const n = Number(data[0]);
h = Number(data[1]);
let pos = 2;
const out = [];
for (let i = 0; i < n; i++) {
  const kind = data[pos];
  const t = Number(data[pos + 1]);
  pos += 2;
  if (kind === "G") glassReady(t);
  else out.push(String(serveCustomer(t)));
}
process.stdout.write(out.join("\n") + "\n");
