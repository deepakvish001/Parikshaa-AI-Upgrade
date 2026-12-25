const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class WorkoutCards {
  constructor(n, seed) {
    this.n = n;
    this.left = n;
    this.state = seed;
    this.moved = new Map();
  }
  at(p) {
    const card = this.moved.get(p);
    return card === undefined ? p + 1 : card;
  }
  draw() {
    this.state = (this.state * 48271) % 2147483647;
    const p = this.state % this.left;
    const card = this.at(p);
    this.moved.set(p, this.at(this.left - 1));
    this.left--;
    if (this.left === 0) this.restart();
    return card;
  }
  restart() {
    this.left = this.n;
    this.moved.clear();
  }
}

const cards = new WorkoutCards(Number(data[0]), Number(data[1]));
const out = [];
for (let i = 3; i < data.length; i++) {
  if (data[i] === "D") out.push(cards.draw());
  else cards.restart();
}
console.log(out.join("\n"));
