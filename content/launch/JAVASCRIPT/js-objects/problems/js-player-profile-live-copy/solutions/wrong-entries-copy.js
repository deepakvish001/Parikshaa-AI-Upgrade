"use strict";
const lines = require("fs").readFileSync(0, "utf8").split("\n");

function cloneProfile(value) {
  if (typeof value !== "object" || value === null) return value;
  if (Array.isArray(value)) return value.map(cloneProfile);
  return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, cloneProfile(v)]));
  const copy = Array.isArray(value) ? [] : {};
  const all = Object.getOwnPropertyDescriptors(value);
  for (const [key, d] of Object.entries(all)) {
    if (Array.isArray(value) && key === "length") continue;
    if ("value" in d) d.value = cloneProfile(d.value);
    Object.defineProperty(copy, key, d);
  }
  return copy;
}

const kit = Object.fromEntries(
  lines[2].trim().split(" ").slice(1).map((part) => {
    const [item, count] = part.split(":");
    return [item, Number(count)];
  })
);
const players = [
  {
    name: lines[0].trim(),
    get total() {
      return this.innings.reduce((s, x) => s + x.runs, 0);
    },
    innings: lines[1].trim().split(" ").slice(1).map((x) => ({ runs: Number(x) })),
    get label() {
      return "#" + this.name;
    },
    set label(word) {
      this.name = word;
    },
    kit,
    get best() {
      return this.innings.reduce((s, x) => Math.max(s, x.runs), 0);
    },
  },
];
const out = [];
for (let i = 0; i < Number(lines[3]); i++) {
  const [op, n, a, b] = lines[4 + i].trim().split(" ");
  const p = players[Number(n)];
  if (op === "copy") players.push(cloneProfile(p));
  else if (op === "bat") p.innings.push({ runs: Number(a) });
  else if (op === "fix") p.innings[Number(a)].runs = Number(b);
  else if (op === "gear") p.kit[a] = Number(b);
  else if (op === "drop") delete p.kit[a];
  else if (op === "call") p.label = a;
  else {
    const gear = Object.entries(p.kit).map(([k, v]) => k + "=" + v).join(",") || "-";
    out.push([p.name, p.total, p.best, p.label, Object.keys(p).join(","), gear].join(" "));
  }
}
console.log(out.join("\n"));
