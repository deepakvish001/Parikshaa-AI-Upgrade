const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

class Tree {
  constructor(xs) {
    this.xs = xs;
    this.ms = new Array(4 * xs.length).fill(0);
    this.bs = new Array(4 * xs.length).fill(Infinity);
    this.log = [];
  }
  insert(m, b) {
    const { xs, ms, bs, log } = this;
    let node = 1, lo = 0, hi = xs.length - 1;
    while (true) {
      const mid = (lo + hi) >> 1;
      if (m * xs[mid] + b < ms[node] * xs[mid] + bs[node]) {
        log.push([node, ms[node], bs[node]]);
        [m, ms[node]] = [ms[node], m];
        [b, bs[node]] = [bs[node], b];
      }
      if (lo === hi) return;
      if (m * xs[lo] + b < ms[node] * xs[lo] + bs[node]) {
        node = 2 * node;
        hi = mid;
      } else {
        node = 2 * node + 1;
        lo = mid + 1;
      }
    }
  }
  undo(length) {
    while (this.log.length > length) {
      const [node, m, b] = this.log.pop();
      this.ms[node] = m;
      this.bs[node] = b;
    }
  }
  ask(x) {
    let best = Infinity, node = 1, lo = 0, hi = this.xs.length - 1;
    while (true) {
      best = Math.min(best, this.ms[node] * x + this.bs[node]);
      if (lo === hi) return best;
      const mid = (lo + hi) >> 1;
      if (x <= this.xs[mid]) {
        node = 2 * node;
        hi = mid;
      } else {
        node = 2 * node + 1;
        lo = mid + 1;
      }
    }
  }
}

function cheapestTow(n, w, fee, rate, load) {
  const xs = [...new Set(load)].sort((a, b) => a - b);
  const older = new Tree(xs), newer = new Tree(xs);
  const base = new Array(n), mark = new Array(n);
  let first = 0, split = 0, dp = 0;
  for (let i = 1; i < n; i++) {
    base[i - 1] = dp + fee[i - 1];
    newer.insert(rate[i - 1], base[i - 1]);
    while (first < i - w) {
      if (first === split) {
        for (let j = i - 1; j >= first; j--) {
          mark[j] = older.log.length;
          older.insert(rate[j], base[j]);
        }
        split = i;
        newer.undo(0);
      }
      older.undo(mark[first]);
      first++;
    }
    dp = Math.min(older.ask(load[i]), newer.ask(load[i]));
  }
  return dp;
}

const n = data[0], w = data[1];
console.log(String(cheapestTow(n, w, data.slice(2, 2 + n), data.slice(2 + n, 2 + 2 * n), data.slice(2 + 2 * n))));
