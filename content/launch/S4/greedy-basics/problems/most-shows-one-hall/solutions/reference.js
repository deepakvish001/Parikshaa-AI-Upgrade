const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0).map(Number);
const n = data[0];
const s = new Array(n), e = new Array(n), order = new Array(n);
for (let i = 0; i < n; i++) {
  s[i] = data[1 + 2 * i];
  e[i] = data[2 + 2 * i];
  order[i] = i;
}
// Earliest end first; on the same end time, the smaller id first.
order.sort((a, b) => (e[a] !== e[b] ? e[a] - e[b] : a - b));
let lastEnd = -1;
const chosen = [];
for (const i of order) {
  if (s[i] < lastEnd) continue; // clashes with the last chosen show
  chosen.push(i + 1); // s >= lastEnd: touching is fine
  lastEnd = e[i];
}
process.stdout.write(chosen.length + "\n" + chosen.join(" ") + "\n");
