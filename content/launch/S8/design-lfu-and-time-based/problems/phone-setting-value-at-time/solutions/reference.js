const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class SettingsLog {
  constructor() {
    this.history = new Map();
  }
  change(setting, time, value) {
    if (!this.history.has(setting)) this.history.set(setting, []);
    const h = this.history.get(setting);
    const old = h.length ? h[h.length - 1][1] : -1;
    h.push([time, value]);
    return old;
  }
  valueAt(setting, time) {
    const h = this.history.get(setting) || [];
    let lo = 0;
    let hi = h.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (h[mid][0] <= time) lo = mid + 1;
      else hi = mid;
    }
    return lo ? h[lo - 1][1] : -1;
  }
}

let at = 0;
const log = new SettingsLog();
let q = Number(data[at++]);
const out = [];
while (q--) {
  const op = data[at++];
  const setting = Number(data[at++]);
  const time = Number(data[at++]);
  out.push(op === "S" ? log.change(setting, time, Number(data[at++])) : log.valueAt(setting, time));
}
console.log(out.join("\n"));
