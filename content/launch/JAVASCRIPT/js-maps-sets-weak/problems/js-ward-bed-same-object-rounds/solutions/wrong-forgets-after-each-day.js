class BedBook {
  constructor() {
    this.made = new Map();
  }
  bed(ward, no) {
    const key = ward + " " + no;
    let one = this.made.get(key);
    if (!one) {
      one = Object.freeze({ ward, no });
      this.made.set(key, one);
    }
    return one;
  }
  compare(morning, night) {
    const both = [];
    const early = [];
    const late = [];
    for (const b of morning) (night.has(b) ? both : early).push(b);
    for (const b of night) if (!morning.has(b)) late.push(b);
    this.made.clear();
    return [both, early, late];
  }
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
const d = Number(lines[0]);
const book = new BedBook();
const received = new Set();
const out = [];
function load(text) {
  const a = (text || "").split(" ").filter(Boolean).map(Number);
  const set = new Set();
  for (let i = 1; i < a.length; i += 2) {
    const bed = book.bed(a[i], a[i + 1]);
    set.add(bed);
    received.add(bed);
  }
  return set;
}
for (let day = 0; day < d; day++) {
  const morning = load(lines[1 + 2 * day]);
  const night = load(lines[2 + 2 * day]);
  for (const group of book.compare(morning, night)) {
    out.push(group.length ? group.map((b) => b.ward + "-" + b.no).join(" ") : "none");
  }
  out.push(received.size);
}
console.log(out.join("\n"));
