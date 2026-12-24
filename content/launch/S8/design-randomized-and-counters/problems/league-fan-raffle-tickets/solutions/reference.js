const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class FanRaffle {
  constructor() {
    this.row = [];
    this.places = new Map();
  }
  buy(fan) {
    let mine = this.places.get(fan);
    if (!mine) {
      mine = [];
      this.places.set(fan, mine);
    }
    this.row.push([fan, mine.length]);
    mine.push(this.row.length - 1);
    return mine.length;
  }
  refund(fan) {
    const mine = this.places.get(fan);
    if (!mine || mine.length === 0) return 0;
    const p = mine.pop();
    const end = this.row.pop();
    if (p < this.row.length) {
      this.row[p] = end;
      this.places.get(end[0])[end[1]] = p;
    }
    return 1;
  }
  draw(r) {
    return this.row.length ? this.row[r % this.row.length][0] : -1;
  }
}

let at = 0;
let q = Number(data[at++]);
const raffle = new FanRaffle();
const out = [];
while (q--) {
  const kind = data[at++];
  const x = Number(data[at++]);
  out.push(kind === "B" ? raffle.buy(x) : kind === "F" ? raffle.refund(x) : raffle.draw(x));
}
console.log(out.join("\n"));
