class Bed {
  constructor(ward, bed) {
    this.ward = ward;
    this.bed = bed;
  }
}

function readChart(text) {
  // TODO: your code here
  return JSON.parse(text);
}

function show(v) {
  if (v === undefined) return "nothing";
  if (v instanceof Bed) return "Bed(" + show(v.ward) + "," + show(v.bed) + ")";
  if (Array.isArray(v)) {
    const items = [];
    for (let i = 0; i < v.length; i++) items.push(i in v ? show(v[i]) : "hole");
    return "[" + items.join(",") + "]";
  }
  if (v !== null && typeof v === "object") {
    return "{" + Object.keys(v).map((k) => k + ":" + show(v[k])).join(",") + "}";
  }
  return JSON.stringify(v);
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
const t = Number(lines[0]);
const out = [];
for (let i = 1; i <= t; i++) out.push(show(readChart(lines[i])));
console.log(out.join("\n"));
