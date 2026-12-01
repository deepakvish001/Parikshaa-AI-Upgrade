const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// val[i]: ghee the roti at height i got when it was put down (0 is the bottom).
// add[i]: ghee still owed to every roti at heights 0..i (a lazy note, passed down on serve).
// Ghee stays below 2^53, so Numbers are exact.
class RotiPlate {
  constructor() {
    this.val = [];
    this.add = [];
  }
  push(x, c) {
    // c rotis with x grams each go on top.
    for (let j = 0; j < c; j++) {
      this.val.push(x);
      this.add.push(0);
    }
  }
  pour(k, v) {
    // The bottom min(k, size) rotis get v more: one note at the highest of them.
    const idx = Math.min(k, this.add.length) - 1;
    if (idx >= 0) this.add[idx] += v;
  }
  serve() {
    if (this.val.length === 0) return -1;
    const t = this.add.length - 1;
    const ans = this.val[t] + this.add[t];
    if (t > 0) this.add[t - 1] += this.add[t]; // the note also covers every roti below
    this.add.pop();
    this.val.pop();
    return ans;
  }
}

const q = Number(data[0]);
const plate = new RotiPlate();
const out = [];
let pos = 1;
for (let i = 0; i < q; i++) {
  const op = data[pos];
  if (op === "1") {
    plate.push(Number(data[pos + 1]), Number(data[pos + 2]));
    pos += 3;
  } else if (op === "2") {
    out.push(String(plate.serve()));
    pos += 1;
  } else {
    plate.pour(Number(data[pos + 1]), Number(data[pos + 2]));
    pos += 3;
  }
}
process.stdout.write(out.join("\n") + "\n");
