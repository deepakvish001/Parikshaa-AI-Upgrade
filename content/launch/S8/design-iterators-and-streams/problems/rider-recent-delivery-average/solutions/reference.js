const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

class RecentAverage {
  constructor(k) { this.k = k; this.times = []; this.head = 0; this.total = 0; }
  add(t) {
    this.times.push(t);
    this.total += t;
    if (this.times.length - this.head > this.k) this.total -= this.times[this.head++];
    return Math.floor(this.total / (this.times.length - this.head));
  }
}

const rider = new RecentAverage(data[0]);
const out = [];
for (let i = 0; i < data[1]; i++) out.push(rider.add(data[2 + i]));
console.log(out.join("\n"));
