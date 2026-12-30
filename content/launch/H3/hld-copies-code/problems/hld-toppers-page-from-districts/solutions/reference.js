/** A district server. All you can do with it is next(). */
class Shard {
  static moved = 0; // rows moved by all shards together
  #rows;
  #at = 0;

  constructor(rows) {
    this.#rows = rows;
  }

  /** The next row as [name, marks], or null when no row is left. */
  next() {
    if (this.#at === this.#rows.length) return null;
    Shard.moved += 1;
    return this.#rows[this.#at++];
  }
}

class Toppers {
  constructor(shards) {
    this.shards = shards;
    this.waiting = []; // { row, marks, shard }, the best first, at most one a shard
    this.owed = shards.map((_, i) => i); // shards with no waiting row
  }

  /** Take the next row of a shard and put it in its place among those that wait. */
  fetch(shard) {
    const row = this.shards[shard].next();
    if (row === null) return;
    const marks = row[1];
    const after = this.waiting.findIndex((w) => w.marks < marks || (w.marks === marks && w.shard > shard));
    this.waiting.splice(after < 0 ? this.waiting.length : after, 0, { row, marks, shard });
  }

  more(k) {
    const page = [];
    while (page.length < k) {
      for (const shard of this.owed) this.fetch(shard);
      this.owed = [];
      if (this.waiting.length === 0) break;
      const { row, shard } = this.waiting.shift();
      page.push(row);
      this.owed.push(shard);
    }
    return page;
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const s = Number(lines[1]);
  const shards = lines.slice(2, 2 + s).map((line) => {
    const rows = line.split(" ").filter((one) => one !== "-").map((one) => one.split(":"));
    return new Shard(rows.map(([name, marks]) => [name, Number(marks)]));
  });
  const toppers = new Toppers(shards);
  const out = [];
  for (const line of lines.slice(2 + s)) {
    const page = toppers.more(Number(line.split(" ")[1]));
    out.push(page.map(([name, marks]) => `${name}:${marks}`).join(" ") || "-", `moved ${Shard.moved}`);
  }
  console.log(out.join("\n"));
}

main();
