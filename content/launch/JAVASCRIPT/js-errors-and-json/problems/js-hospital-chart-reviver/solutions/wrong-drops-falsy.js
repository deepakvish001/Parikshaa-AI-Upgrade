class Bed {
  constructor(ward, bed) {
    this.ward = ward;
    this.bed = bed;
  }
}

function readChart(text) {
  return JSON.parse(text, (key, value) => {
    if (value === "NA" || (!value && key !== "")) return undefined;
    if (Array.isArray(value)) return value.filter((x) => x !== undefined);
    if (key.endsWith("At") && typeof value === "string" && /^\d\d:\d\d$/.test(value)) {
      return Number(value.slice(0, 2)) * 60 + Number(value.slice(3));
    }
    if (value !== null && typeof value === "object" && Object.hasOwn(value, "ward") && Object.hasOwn(value, "bed")) {
      return new Bed(value.ward, value.bed);
    }
    return value;
  });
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
