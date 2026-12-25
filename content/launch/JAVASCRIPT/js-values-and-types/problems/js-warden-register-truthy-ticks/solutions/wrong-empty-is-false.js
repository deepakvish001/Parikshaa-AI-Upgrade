function tally(entries) {
  let present = 0;
  let firstFalsy = 0;
  for (let i = 0; i < entries.length; i++) {
    const e = entries[i];
    if (e && !(typeof e === "object" && Object.keys(e).length === 0)) present++;
    else if (firstFalsy === 0) firstFalsy = i + 1;
  }
  return [present, firstFalsy];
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
