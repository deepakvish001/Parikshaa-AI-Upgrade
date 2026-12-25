const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

let total = 0;
class LaundryBag {
  owner;
  constructor(owner) {
    this.owner = owner;
  }
  get clothes() {
    return total;
  }
  add(k) {
    total += k;
  }
  takeOut(k) {
    if (k > total) return false;
    total -= k;
    return true;
  }
}

let p = 0;
const next = () => data[p++];
const n = Number(next());
const q = Number(next());
const bags = [];
for (let i = 0; i < n; i++) bags.push(new LaundryBag(next()));
const out = [];
for (let t = 0; t < q; t++) {
  const cmd = next();
  const bag = bags[Number(next()) - 1];
  if (cmd === "add") {
    bag.add(Number(next()));
    out.push(String(bag.clothes));
  } else if (cmd === "take") {
    const ok = bag.takeOut(Number(next()));
    out.push((ok ? "yes " : "no ") + bag.clothes);
  } else {
    out.push(bag.owner + " " + bag.clothes);
  }
}
console.log(out.join("\n"));
