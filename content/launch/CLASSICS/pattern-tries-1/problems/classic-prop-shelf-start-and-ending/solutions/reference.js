const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class PropShelf {
  constructor(words) {
    let total = 1;
    for (const w of words) total += (w.length + 1) * (w.length + 1) + (w.length * (w.length + 1)) / 2;
    this.child = new Int32Array(total * 27);
    this.last = new Int32Array(total);
    let used = 1;
    for (let index = 0; index < words.length; index++) {
      const word = words[index];
      for (let cut = 0; cut <= word.length; cut++) {
        const key = word.slice(cut) + "{" + word;
        let node = 0;
        for (let i = 0; i < key.length; i++) {
          const slot = node * 27 + key.charCodeAt(i) - 97;
          if (!this.child[slot]) this.child[slot] = used++;
          node = this.child[slot];
          this.last[node] = index;
        }
      }
    }
  }

  latest(start, ending) {
    const key = ending + "{" + start;
    let node = 0;
    for (let i = 0; i < key.length; i++) {
      node = this.child[node * 27 + key.charCodeAt(i) - 97];
      if (!node) return -1;
    }
    return this.last[node];
  }
}

const n = Number(data[0]);
const q = Number(data[1]);
const shelf = new PropShelf(data.slice(2, 2 + n));
const out = [];
for (let i = 0; i < q; i++) out.push(shelf.latest(data[2 + n + 2 * i], data[3 + n + 2 * i]));
console.log(out.join("\n"));
