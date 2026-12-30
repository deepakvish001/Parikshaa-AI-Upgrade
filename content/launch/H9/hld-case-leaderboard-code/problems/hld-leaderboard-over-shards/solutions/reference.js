/** Given: one shard. It knows only its own entries, { player, score }, in the order of the board. */
class Shard {
  constructor() {
    this.rows = [];
    this.returned = 0; // entries that read gave out
  }

  put(player, score) {
    this.rows.splice(this.place(player, score), 0, { player, score });
  }

  drop(player, score) {
    const i = this.rows.findIndex((row) => row.player === player && row.score === score);
    if (i < 0) throw new Error(`no entry ${player} ${score}`);
    this.rows.splice(i, 1);
  }

  size() {
    return this.rows.length;
  }

  higher(score) {
    return this.place("", score);
  }

  place(player, score) {
    const i = this.rows.findIndex((row) => row.score < score || (row.score === score && row.player >= player));
    return i < 0 ? this.rows.length : i;
  }

  read(start, count) {
    const from = Math.max(0, start);
    const part = this.rows.slice(from, from + Math.max(0, count));
    this.returned += part.length;
    return part.map((row) => ({ ...row }));
  }
}

class Board {
  constructor(cuts, shards) {
    Object.assign(this, { cuts, shards });
    this.scores = new Map();
  }

  /** The number of the shard for this score. */
  home(score) {
    return this.cuts.filter((cut) => cut <= score).length - 1;
  }

  /** How many entries stand on the shards above this one. */
  before(home) {
    return this.shards.slice(home + 1).reduce((sum, shard) => sum + shard.size(), 0);
  }

  setScore(player, score) {
    const old = this.scores.get(player);
    if (old !== undefined) this.shards[this.home(old)].drop(player, old);
    this.shards[this.home(score)].put(player, score);
    this.scores.set(player, score);
  }

  rank(player) {
    const score = this.scores.get(player);
    if (score === undefined) return null;
    const home = this.home(score);
    return 1 + this.before(home) + this.shards[home].higher(score);
  }

  /** Up to count entries of the whole board from position start on. */
  window(start, count) {
    const found = [];
    for (const shard of [...this.shards].reverse()) {
      if (found.length === count) break;
      if (start >= shard.size()) {
        start -= shard.size();
        continue;
      }
      found.push(...shard.read(start, count - found.length));
      start = 0;
    }
    return found;
  }

  top(n) {
    return this.window(0, n);
  }

  around(player, n) {
    const score = this.scores.get(player);
    if (score === undefined) return [];
    const home = this.home(score);
    const position = this.before(home) + this.shards[home].place(player, score);
    const first = Math.max(0, position - n);
    return this.window(first, position + n + 1 - first);
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const cuts = lines[1].trim().split(" ").map(Number);
  const shards = cuts.map(() => new Shard());
  const board = new Board([...cuts], [...shards]);
  const text = (found) => found.map(({ player, score }) => `${player}:${score}`).join(" ") || "none";
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, ...rest] = line.trim().split(" ");
    if (kind === "set") {
      board.setScore(rest[0], Number(rest[1]));
      continue;
    }
    if (kind === "sizes") {
      out.push(shards.map((shard) => shard.size()).join(" "));
      continue;
    }
    for (const shard of shards) shard.returned = 0;
    let allowed = 0;
    let answer;
    if (kind === "rank") {
      answer = board.rank(rest[0]) ?? "none";
    } else if (kind === "top") {
      allowed = Number(rest[0]);
      answer = text(board.top(allowed));
    } else {
      const n = Number(rest[1]);
      allowed = 2 * n + 1;
      answer = text(board.around(rest[0], n));
    }
    const returned = shards.reduce((sum, shard) => sum + shard.returned, 0);
    out.push(returned > allowed ? "read too much" : answer);
  }
  console.log(out.join("\n"));
}

main();
