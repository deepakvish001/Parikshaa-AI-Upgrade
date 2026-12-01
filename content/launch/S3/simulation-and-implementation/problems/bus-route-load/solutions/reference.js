// Get off first, then board as many as fit. Every value stays below 2^53, so Number is exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const cap = Number(data[1]);
let load = 0;
let peak = 0;
const waits = new Array(n);
for (let i = 0; i < n; i++) {
  const d = Number(data[2 + 2 * i]);
  const u = Number(data[3 + 2 * i]);
  load -= d;
  const board = Math.min(u, cap - load);
  waits[i] = u - board;
  load += board;
  if (load > peak) peak = load;
}
process.stdout.write(waits.join(" ") + "\n" + peak + "\n");
