const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class Equalizer {
  constructor(n) {
    this.history = Array.from({ length: n + 1 }, () => [[0, 0]]);
    this.saved = 0;
  }
  moveSlider(slider, level) {
    const h = this.history[slider];
    const last = h[h.length - 1];
    const old = last[1];
    if (last[0] === this.saved) last[1] = level;
    else h.push([this.saved, level]);
    return old;
  }
  savePreset() {
    return this.saved++;
  }
  levelIn(preset, slider) {
    const h = this.history[slider];
    let lo = 0;
    let hi = h.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (h[mid][0] <= preset) lo = mid + 1;
      else hi = mid;
    }
    return h[lo - 1][1];
  }
}

let at = 0;
const eq = new Equalizer(Number(data[at++]));
let q = Number(data[at++]);
const out = [];
while (q--) {
  const op = data[at++];
  if (op === "S") out.push(eq.savePreset());
  else {
    const a = Number(data[at++]);
    const b = Number(data[at++]);
    out.push(op === "M" ? eq.moveSlider(a, b) : eq.levelIn(a, b));
  }
}
console.log(out.join("\n"));
