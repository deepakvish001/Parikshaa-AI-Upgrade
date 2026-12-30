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
    // TODO: keep what you need
  }

  setScore(player, score) {
  }

  rank(player) {
    return null;
  }

  top(n) {
    return [];
  }

  around(player, n) {
    return [];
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
