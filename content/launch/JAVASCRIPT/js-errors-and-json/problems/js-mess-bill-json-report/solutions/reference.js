class Money {
  constructor(paise) {
    this.paise = paise;
  }
  toJSON() {
    return "Rs " + Math.floor(this.paise / 100) + "." + String(this.paise % 100).padStart(2, "0");
  }
}

function makeReport(data, hidden) {
  return JSON.stringify(data, function (key, value) {
    if (!Array.isArray(this) && hidden.has(key)) return undefined;
    const original = this[key];
    if (original instanceof Money && original.paise === 0) return undefined;
    if (value instanceof Set) return [...value].sort();
    return value;
  });
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
const hidden = new Set(lines[0].trim().split(/\s+/).slice(1));
const [n, total] = lines[1].trim().split(/\s+/).map(Number);
const students = [];
for (let i = 0; i < n; i++) {
  const t = lines[2 + i].trim().split(/\s+/);
  const m = Number(t[6]);
  const p = Number(t[7 + m]);
  students.push({
    name: t[0],
    room: Number(t[1]),
    phone: t[2],
    due: new Money(Number(t[3])),
    fine: new Money(Number(t[4])),
    note: t[5] === "-" ? undefined : t[5],
    meals: new Set(t.slice(7, 7 + m)),
    paid: t.slice(8 + m, 8 + m + p).map((x) => new Money(Number(x))),
  });
}
console.log(makeReport({ students, total: new Money(total) }, hidden));
