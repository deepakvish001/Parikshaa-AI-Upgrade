const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const ev = [];
for (let i = 0; i < n; i++) {
  const start = Number(data[1 + 3 * i]);
  const end = Number(data[2 + 3 * i]);
  // Every value is below 2^53, so plain numbers hold start, end and the length exactly.
  ev.push({ start, length: end - start, name: data[3 + 3 * i] });
}
ev.sort((a, b) => {
  if (a.start !== b.start) return a.start - b.start;
  if (a.length !== b.length) return a.length - b.length;
  return a.name < b.name ? -1 : a.name > b.name ? 1 : 0;
});
process.stdout.write(ev.map((e) => e.name).join("\n") + "\n");
