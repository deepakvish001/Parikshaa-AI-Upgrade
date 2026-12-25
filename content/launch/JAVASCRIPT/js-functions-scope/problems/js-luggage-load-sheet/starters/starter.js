const data = require("fs").readFileSync(0, "utf8").trim().split(/\s+/).map(Number);
let at = 0;
const num = () => data[at++];

// write joinGroups and loadSheet, both take any number of arguments

const out = [];
for (let t = num(); t > 0; t--) {
  const limit = num(), g = num();
  const groups = [];
  for (let i = 0; i < g; i++) {
    const c = num();
    groups.push(data.slice(at, at + c));
    at += c;
  }
  const all = joinGroups(...groups);
  out.push(loadSheet(limit, ...all).join(" "));
}
console.log(out.join("\n"));
