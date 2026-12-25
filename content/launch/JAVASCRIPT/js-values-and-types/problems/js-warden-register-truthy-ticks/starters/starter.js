// TODO: return [number of truthy entries, position of the first falsy one or 0]
function tally(entries) {
  return [0, 0];
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
const read = (text) => (text.trim() === "undefined" ? undefined : JSON.parse(text));
let at = 0;
const t = Number(lines[at++]);
const out = [];
for (let n = 0; n < t; n++) {
  const k = Number(lines[at++]);
  const entries = [];
  for (let i = 0; i < k; i++) entries.push(read(lines[at++]));
  out.push(tally(entries).join(" "));
}
console.log(out.join("\n"));
