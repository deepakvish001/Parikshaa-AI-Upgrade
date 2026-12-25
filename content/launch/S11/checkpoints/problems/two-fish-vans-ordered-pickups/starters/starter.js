const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

class Side {
  constructor(places, w) {
    this.places = places;
    this.w = w;
    this.size = places.length;
    this.left = new Float64Array(this.size + 1).fill(Infinity);
    this.right = new Float64Array(this.size + 1).fill(Infinity);
    this.extra = 0;
    this.best = Infinity;
  }
  put(i, value) {
    const stored = value - this.extra;
    this.best = Math.min(this.best, stored);
    for (let at = i + 1; at <= this.size; at += at & -at) this.left[at] = Math.min(this.left[at], stored - this.w * this.places[i]);
    for (let at = this.size - i; at <= this.size; at += at & -at) this.right[at] = Math.min(this.right[at], stored + this.w * this.places[i]);
  }
  reach(i) {
    let low = Infinity;
    let high = Infinity;
    const here = this.w * this.places[i];
    for (let at = i + 1; at > 0; at &= at - 1) low = Math.min(low, this.left[at]);
    for (let at = this.size - i; at > 0; at &= at - 1) high = Math.min(high, this.right[at]);
    return this.extra + Math.min(low + here, high - here);
  }
}

function cheapestFuel(sa, sb, p, q, x) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
