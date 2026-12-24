const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class OfflineShelf {
  constructor(slots) {
    this.slots = slots;
    this.fewest = 0;
    this.entry = new Map(); // video -> [minute, uses]
    this.group = new Map(); // uses -> Set, oldest use first
  }
  put(uses, video) {
    if (!this.group.has(uses)) this.group.set(uses, new Set());
    this.group.get(uses).add(video);
  }
  bump(video) {
    const e = this.entry.get(video);
    const old = this.group.get(e[1]);
    old.delete(video);
    if (old.size === 0) {
      this.group.delete(e[1]);
      if (this.fewest === e[1]) this.fewest++;
    }
    e[1]++;
    this.put(e[1], video);
  }
  download(video, minute) {
    let removed = -1;
    if (this.entry.has(video)) {
      this.bump(video);
      this.entry.get(video)[0] = minute;
    } else {
      if (this.entry.size === this.slots) {
        const set = this.group.get(this.fewest);
        removed = set.values().next().value;
        set.delete(removed);
        this.entry.delete(removed);
      }
      this.entry.set(video, [minute, 1]);
      this.put(1, video);
      this.fewest = 1;
    }
    return removed;
  }
  resume(video) {
    if (!this.entry.has(video)) return -1;
    this.bump(video);
    return this.entry.get(video)[0];
  }
}

let at = 0;
const shelf = new OfflineShelf(Number(data[at++]));
let q = Number(data[at++]);
const out = [];
while (q--) {
  const op = data[at++];
  const video = Number(data[at++]);
  out.push(op === "D" ? shelf.download(video, Number(data[at++])) : shelf.resume(video));
}
console.log(out.join("\n"));
