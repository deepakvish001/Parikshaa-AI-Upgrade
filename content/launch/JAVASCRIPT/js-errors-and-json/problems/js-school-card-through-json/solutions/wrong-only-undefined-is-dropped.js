const lines = require("fs").readFileSync(0, "utf8").split("\n");
let row = 0;
const read = () => lines[row++].trim().split(" ");

function sendCard(card) {
  const text = JSON.stringify(card);
  const back = JSON.parse(text);
  const dropped = [];
  const nulled = [];
  let holes = 0;
  for (const key of Object.keys(card)) {
    const before = card[key];
    if (before === undefined) {
      dropped.push(key);
    } else if (typeof before === "function") {
      continue;
    } else if (before !== null && back[key] === null) {
      nulled.push(key);
    } else if (Array.isArray(before)) {
      for (let i = 0; i < before.length; i++) {
        if (before[i] !== null && back[key][i] === null) holes++;
      }
    }
  }
  return { text, dropped, nulled, holes };
}

const item = (word) => {
  if (word === "null") return null;
  if (word === "nan") return NaN;
  if (word === "inf") return Infinity;
  if (word === "undef") return undefined;
  if (word === "fn") return () => 1;
  return Number(word);
};
const out = [];
const t = Number(read()[0]);
for (let c = 0; c < t; c++) {
  const k = Number(read()[0]);
  const card = {};
  for (let i = 0; i < k; i++) {
    const [key, type, ...rest] = read();
    if (type === "num") card[key] = Number(rest[0]);
    else if (type === "str") card[key] = rest[0];
    else if (type === "bool") card[key] = rest[0] === "true";
    else if (type === "list") card[key] = rest.slice(1).map(item);
    else card[key] = item(type);
  }
  const res = sendCard(card);
  out.push(res.text);
  out.push(`dropped: ${res.dropped.join(" ") || "-"}`);
  out.push(`nulled: ${res.nulled.join(" ") || "-"}`);
  out.push(`holes: ${res.holes}`);
}
console.log(out.join("\n"));
