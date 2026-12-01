// Length first (small numbers, so the subtraction is safe); for equal lengths, the dictionary order.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const w = data.slice(1, 1 + n);
w.sort((x, y) => x.length - y.length || (x < y ? -1 : x > y ? 1 : 0));
process.stdout.write(w.join(" ") + "\n");
