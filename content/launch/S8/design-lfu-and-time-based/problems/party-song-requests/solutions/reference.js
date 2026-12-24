const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class SongQueue {
  constructor() {
    this.waiting = new Map();
    this.piles = [[]];
    this.top = 0;
  }
  request(song) {
    const c = (this.waiting.get(song) || 0) + 1;
    this.waiting.set(song, c);
    if (c === this.piles.length) this.piles.push([]);
    this.piles[c].push(song);
    this.top = Math.max(this.top, c);
    return c;
  }
  playNext() {
    if (this.top === 0) return -1;
    const song = this.piles[this.top].pop();
    this.waiting.set(song, this.waiting.get(song) - 1);
    if (this.piles[this.top].length === 0) this.top--;
    return song;
  }
}

let at = 0;
const queue = new SongQueue();
let q = Number(data[at++]);
const out = [];
while (q--) {
  out.push(data[at++] === "R" ? queue.request(Number(data[at++])) : queue.playNext());
}
console.log(out.join("\n"));
