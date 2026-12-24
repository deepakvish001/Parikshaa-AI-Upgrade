const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

class PrizeLine {
  constructor(k) { this.k = k; this.h = []; }
  add(p) {
    const h = this.h;
    if (h.length < this.k) {
      let i = h.length;
      h.push(p);
      while (i > 0 && h[(i - 1) >> 1] > p) {
        h[i] = h[(i - 1) >> 1];
        i = (i - 1) >> 1;
      }
      h[i] = p;
    } else if (p > h[0]) {
      let i = 0;
      while (2 * i + 1 < h.length) {
        let c = 2 * i + 1;
        if (c + 1 < h.length && h[c + 1] < h[c]) c++;
        if (p <= h[c]) break;
        h[i] = h[c];
        i = c;
      }
      h[i] = p;
    }
    return h.length === this.k ? h[0] : -1;
  }
}

const contest = new PrizeLine(data[0]);
const out = [];
for (let i = 0; i < data[1]; i++) out.push(contest.add(data[2 + i]));
console.log(out.join("\n"));
