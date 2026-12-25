const lines = require("fs").readFileSync(0, "utf8").split("\n");

class Sheet {
  constructor() {
    this.number = new Array(676).fill(0);
    this.parts = new Array(676).fill(null);
  }

  setValue(cell, v) {
    const i = this.spot(cell);
    this.number[i] = v;
    this.parts[i] = null;
  }

  setSum(cell, refs) {
    const count = new Map();
    for (const ref of refs) {
      const ends = ref.split(":");
      const first = this.spot(ends[0]);
      const last = this.spot(ends[ends.length - 1]);
      for (let row = Math.floor(first / 26); row <= Math.floor(last / 26); row++) {
        for (let col = first % 26; col <= last % 26; col++) {
          const j = row * 26 + col;
          count.set(j, (count.get(j) || 0) + 1);
        }
      }
    }
    this.parts[this.spot(cell)] = [...count];
  }

  get(cell) {
    const memo = new Map();
    const value = (i) => {
      if (this.parts[i] === null) return this.number[i];
      if (!memo.has(i)) {
        let total = 0;
        for (const [j, times] of this.parts[i]) total += times * value(j);
        memo.set(i, total);
      }
      return memo.get(i);
    };
    return value(this.spot(cell));
  }

  spot(name) {
    return (Number(name.slice(1)) - 1) * 26 + name.charCodeAt(0) - 65;
  }
}

const sheet = new Sheet();
const out = [];
for (let t = 1; t <= Number(lines[0]); t++) {
  const words = lines[t].trim().split(/\s+/);
  if (words[0] === "set") sheet.setValue(words[1], Number(words[2]));
  else if (words[0] === "sum") sheet.setSum(words[1], words.slice(3));
  else out.push(sheet.get(words[1]));
}
console.log(out.join("\n"));
