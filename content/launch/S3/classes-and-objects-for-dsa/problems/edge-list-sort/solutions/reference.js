// Every value is at most 2 * 10^9 in size, far below 2^53, so Number is exact here.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const m = Number(data[0]);
const edges = [];
for (let i = 0; i < m; i++) {
  edges.push({ u: Number(data[1 + 3 * i]), v: Number(data[2 + 3 * i]), w: Number(data[3 + 3 * i]) });
}
// The compare function returns a negative number, 0 or a positive number, like compareTo.
edges.sort((a, b) => (a.w !== b.w ? a.w - b.w : a.u !== b.u ? a.u - b.u : a.v - b.v));
process.stdout.write(edges.map((e) => `${e.u} ${e.v} ${e.w}`).join("\n") + "\n");
