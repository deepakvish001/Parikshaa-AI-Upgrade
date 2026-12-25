const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

class NewsBundles {
  constructor(counts, editions) {
    this.left = counts.slice();
    this.editions = editions;
    this.front = 0;
  }
  hand(x) {
    while (this.front < this.left.length && this.left[this.front] < x) {
      x -= this.left[this.front];
      this.front++;
    }
    if (this.front === this.left.length) return -1;
    this.left[this.front] -= x;
    return this.editions[this.front];
  }
}

const n = data[0];
const q = data[1];
const counts = [];
const editions = [];
for (let i = 0; i < n; i++) {
  counts.push(data[2 + 2 * i]);
  editions.push(data[3 + 2 * i]);
}
const agent = new NewsBundles(counts, editions);
const out = [];
for (let i = 0; i < q; i++) out.push(agent.hand(data[2 + 2 * n + i]));
console.log(out.join("\n"));
