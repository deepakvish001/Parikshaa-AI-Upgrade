const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class Belt {
  constructor(weights) { this.weights = weights; this.at = 0; }
  more() { return this.at < this.weights.length; }
  take() { return this.weights[this.at++]; }
}

class PeekingBelt {
  constructor(belt) { this.belt = belt; this.held = -1; }
  peek() {
    if (this.held === -1 && this.belt.more()) this.held = this.belt.take();
    return this.held;
  }
  next() {
    const weight = this.peek();
    this.held = -1;
    return weight;
  }
  hasNext() { return this.held !== -1 || this.belt.more(); }
}

const n = Number(data[0]);
const q = Number(data[1]);
const scanner = new PeekingBelt(new Belt(data.slice(2, 2 + n).map(Number)));
const out = [];
for (let i = 2 + n; i < 2 + n + q; i++) {
  if (data[i] === "peek") out.push(scanner.peek());
  else if (data[i] === "next") out.push(scanner.next());
  else out.push(scanner.hasNext() ? 1 : 0);
}
console.log(out.join("\n"));
