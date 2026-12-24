const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

class HintLimit {
  constructor(k, window) {
    this.k = k;
    this.window = window;
    this.given = new Map();
  }
  tap(player, t) {
    let q = this.given.get(player);
    if (!q) {
      q = { times: [], head: 0 };
      this.given.set(player, q);
    }
    while (q.head < q.times.length && q.times[q.head] <= t - this.window) q.head++;
    if (q.times.length - q.head >= this.k) return 0;
    q.times.push(t);
    return 1;
  }
}

let at = 0;
const limit = new HintLimit(data[at++], data[at++]);
let q = data[at++];
const out = [];
while (q--) {
  const player = data[at++];
  out.push(limit.tap(player, data[at++]));
}
console.log(out.join("\n"));
