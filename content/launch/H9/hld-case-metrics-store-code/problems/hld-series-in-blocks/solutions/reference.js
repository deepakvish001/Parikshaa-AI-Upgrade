class Store {
  constructor(size, most) {
    this.size = size;
    this.most = most;
    this.series = new Map(); // name -> Map of block number -> { count, sum, points }; a shrunk block has points null
    this.openFrom = 0; // the first block that is not shrunk
  }

  add(name, at, value) {
    const number = Math.floor(at / this.size);
    if (number < this.openFrom) return false;
    if (!this.series.has(name)) {
      if (this.series.size >= this.most) return false;
      this.series.set(name, new Map());
    }
    const blocks = this.series.get(name);
    if (!blocks.has(number)) blocks.set(number, { count: 0, sum: 0, points: [] });
    const block = blocks.get(number);
    block.count += 1;
    block.sum += value;
    block.points.push({ at, value });
    return true;
  }

  shrink(before) {
    this.openFrom = Math.max(this.openFrom, Math.floor(before / this.size));
    let held = 0;
    for (const blocks of this.series.values()) {
      for (const [number, block] of blocks) {
        if (number < this.openFrom) block.points = null;
        held += block.points === null ? 1 : block.points.length;
      }
    }
    return held;
  }

  total(name, start, end) {
    let count = 0;
    let sum = 0;
    for (const [number, block] of this.series.get(name) ?? []) {
      const first = number * this.size;
      const last = block.points === null ? first : first + this.size - 1;
      if (start <= first && last < end) {
        count += block.count;
        sum += block.sum;
      } else if (block.points !== null && first < end && start <= last) {
        for (const { at, value } of block.points) {
          if (at < start || at >= end) continue;
          count += 1;
          sum += value;
        }
      }
    }
    return { count, sum };
  }

  alarm(name, limit, minutes, now) {
    const present = Math.floor(now / 60);
    for (let minute = present - minutes; minute < present; minute++) {
      const { count, sum } = this.total(name, 60 * minute, 60 * minute + 60);
      if (count === 0 || sum <= limit * count) return false;
    }
    return true;
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const store = new Store(...lines[1].split(" ").map(Number));
  const out = [];
  for (const line of lines.slice(2)) {
    const [what, ...w] = line.split(" ");
    const [name, ...rest] = w;
    const numbers = rest.map(Number);
    if (what === "add") {
      out.push(store.add(name, ...numbers) ? "stored" : "refused");
    } else if (what === "shrink") {
      out.push(store.shrink(Number(w[0])));
    } else if (what === "total") {
      const { count, sum } = store.total(name, ...numbers);
      out.push(`${count} ${sum}`);
    } else {
      out.push(store.alarm(name, ...numbers) ? "ring" : "quiet");
    }
  }
  console.log(out.join("\n"));
}

main();
