const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A small min-heap of numbers.
class MinHeap {
  constructor() {
    this.a = [];
  }
  push(v) {
    const a = this.a;
    a.push(v);
    let i = a.length - 1;
    while (i > 0 && a[(i - 1) >> 1] > a[i]) {
      const p = (i - 1) >> 1;
      [a[i], a[p]] = [a[p], a[i]];
      i = p;
    }
  }
  pop() {
    const a = this.a;
    const top = a[0];
    const last = a.pop();
    if (a.length > 0) {
      a[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1, r = l + 1;
        let b = i;
        if (l < a.length && a[l] < a[b]) b = l;
        if (r < a.length && a[r] < a[b]) b = r;
        if (b === i) break;
        [a[i], a[b]] = [a[b], a[i]];
        i = b;
      }
    }
    return top;
  }
}

// Walk past the stalls in order and stop at every one. If the money drops below 0,
// undo the worst stop taken so far: the most negative amount (the top of the min-heap).
// Money stays below 2^53 here, so a Number is exact.
function mostStops(money, gains) {
  const taken = new MinHeap();
  let stops = 0;
  for (const g of gains) {
    money += g;
    stops += 1;
    if (g < 0) taken.push(g);
    if (money < 0) {
      money -= taken.pop();
      stops -= 1;
    }
  }
  return stops;
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[pos++]);
  const m = Number(data[pos++]);
  const gains = new Array(n);
  for (let i = 0; i < n; i++) gains[i] = Number(data[pos++]);
  out.push(String(mostStops(m, gains)));
}
process.stdout.write(out.join("\n") + "\n");
