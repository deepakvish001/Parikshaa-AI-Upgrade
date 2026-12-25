const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const INF = 1000000000000;

class Net {
  constructor(n) {
    this.head = Array.from({ length: n + 1 }, () => []);
    this.to = [];
    this.cap = [];
    this.level = new Array(n + 1);
    this.at = new Array(n + 1);
  }
  add(u, v, c) {
    this.head[u].push(this.to.length);
    this.to.push(v);
    this.cap.push(c);
    this.head[v].push(this.to.length);
    this.to.push(u);
    this.cap.push(0);
  }
  layers(s, t) {
    this.level.fill(-1);
    this.level[s] = 0;
    const order = [s];
    for (let i = 0; i < order.length; i++) {
      const u = order[i];
      for (const e of this.head[u]) {
        if (this.cap[e] && this.level[this.to[e]] < 0) {
          this.level[this.to[e]] = this.level[u] + 1;
          order.push(this.to[e]);
        }
      }
    }
    return this.level[t] >= 0;
  }
  push(u, t, limit) {
    if (u === t) return limit;
    for (; this.at[u] < this.head[u].length; this.at[u]++) {
      const e = this.head[u][this.at[u]];
      const v = this.to[e];
      if (!this.cap[e] || this.level[v] !== this.level[u] + 1) continue;
      const got = this.push(v, t, Math.min(limit, this.cap[e]));
      if (got) {
        this.cap[e] -= got;
        this.cap[e ^ 1] += got;
        return got;
      }
    }
    return 0;
  }
  flow(s, t) {
    let total = 0;
    while (this.layers(s, t)) {
      this.at.fill(0);
      for (let got = this.push(s, t, INF * 100); got > 0; got = this.push(s, t, INF * 100)) total += got;
    }
    return total;
  }
}

function fishPerNight(n, links, hired, nights) {
  // TODO: your code here
  return [];
}

// read the input, solve, print
