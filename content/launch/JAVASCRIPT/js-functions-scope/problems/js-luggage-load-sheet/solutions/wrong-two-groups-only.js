const data = require("fs").readFileSync(0, "utf8").trim().split(/\s+/).map(Number);
let at = 0;
const num = () => data[at++];

function joinGroups(first = [], second = []) {
  const groups = [first, second];
  const all = [];
  for (const group of groups) for (const w of group) all.push(w);
  return all;
}

function loadSheet(limit, ...weights) {
  let loaded = 0, heavy = 0;
  for (const w of weights) {
    if (w <= limit) loaded += w;
    else heavy++;
  }
  return [weights.length, loaded, heavy];
}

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
