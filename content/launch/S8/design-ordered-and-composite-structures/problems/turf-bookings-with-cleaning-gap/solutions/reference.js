const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class TurfDiary {
  constructor(gap) {
    this.gap = gap;
    this.starts = [];
    this.ends = [];
  }
  find(start) {
    let lo = 0;
    let hi = this.starts.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (this.starts[mid] < start) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  }
  book(start, end) {
    const at = this.find(start);
    if (at < this.starts.length && end + this.gap > this.starts[at]) return 0;
    if (at > 0 && this.ends[at - 1] + this.gap > start) return 0;
    this.starts.splice(at, 0, start);
    this.ends.splice(at, 0, end);
    return 1;
  }
  cancel(start) {
    const at = this.find(start);
    if (this.starts[at] !== start) return 0;
    this.starts.splice(at, 1);
    this.ends.splice(at, 1);
    return 1;
  }
}

let i = 0;
let q = Number(data[i++]);
const diary = new TurfDiary(Number(data[i++]));
const out = [];
while (q--) {
  const op = data[i++];
  const start = Number(data[i++]);
  out.push(op === "B" ? diary.book(start, Number(data[i++])) : diary.cancel(start));
}
console.log(out.join("\n"));
