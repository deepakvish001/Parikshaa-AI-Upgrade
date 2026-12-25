const nothing = new Set();

function common(one, two) {
  const [small, big] = one.size <= two.size ? [one, two] : [two, one];
  let count = 0;
  for (const item of small) if (big.has(item)) count++;
  return count;
}

class Catalogue {
  constructor() {
    this.copies = new Map();
    this.labels = new Map();
  }
  tag(copy, label) {
    copy = this.same(copy);
    if (!this.copies.has(label)) this.copies.set(label, new Set());
    if (!this.labels.has(copy)) this.labels.set(copy, new Set());
    if (this.copies.get(label).has(copy)) return false;
    this.copies.get(label).add(copy);
    this.labels.get(copy).add(label);
    return true;
  }
  same(copy) {
    this.first = this.first || new Map();
    if (!this.first.has(copy.title)) this.first.set(copy.title, copy);
    return this.first.get(copy.title);
  }
  untag(copy, label) {
    copy = this.same(copy);
    const holders = this.copies.get(label);
    if (!holders || !holders.delete(copy)) return false;
    this.labels.get(copy).delete(label);
    return true;
  }
  withdraw(copy) {
    copy = this.same(copy);
    const mine = this.labels.get(copy) || nothing;
    let count = 0;
    for (const label of mine) {
      this.untag(copy, label);
      count++;
    }
    return count;
  }
  compare(a, b) {
    const x = this.copies.get(a) || nothing;
    const y = this.copies.get(b) || nothing;
    const both = common(x, y);
    return [both, x.size - both, x.size + y.size - both];
  }
  shared(x, y) {
    x = this.same(x);
    y = this.same(y);
    return common(this.labels.get(x) || nothing, this.labels.get(y) || nothing);
  }
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
const q = Number(lines[0].split(" ")[1]);
const copies = [null, ...lines[1].split(" ").map((title) => ({ title }))];
const catalogue = new Catalogue();
const out = [];
for (let k = 0; k < q; k++) {
  const [cmd, one, two] = lines[2 + k].split(" ");
  if (cmd === "T") out.push(catalogue.tag(copies[one], two) ? "yes" : "no");
  else if (cmd === "U") out.push(catalogue.untag(copies[one], two) ? "yes" : "no");
  else if (cmd === "W") out.push(catalogue.withdraw(copies[one]));
  else if (cmd === "C") out.push(catalogue.compare(one, two).join(" "));
  else out.push(catalogue.shared(copies[one], copies[two]));
}
console.log(out.join("\n"));
