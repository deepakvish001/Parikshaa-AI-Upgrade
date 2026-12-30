class RoomLevels {
  constructor(base, grow) {
    Object.assign(this, { base, grow, levels: [] });
  }

  flush(run) {
    let coming = run;
    for (let at = 0; ; at++) {
      const merged = this.merge(coming, this.levels[at] ?? [], this.levels.slice(at + 1));
      if (merged.length <= this.base * this.grow ** at) {
        this.levels[at] = merged;
        return;
      }
      this.levels[at] = [];
      coming = merged;
    }
  }

  /** One sorted run; a mark stays only while a level below may hold its room. */
  merge(newer, older, below) {
    const ends = below.filter((run) => run.length > 0).map((run) => [run[0].room, run.at(-1).room]);
    const out = [];
    let [i, j] = [0, 0];
    while (i < newer.length || j < older.length) {
      let entry;
      if (j === older.length || (i < newer.length && newer[i].room <= older[j].room)) {
        entry = newer[i++];
        if (older[j]?.room === entry.room) j++;
      } else {
        entry = older[j++];
      }
      const { room, name } = entry;
      if (name !== null || ends.some(([first, last]) => first <= room && room <= last)) out.push(entry);
    }
    return out;
  }
}

// ---- The program around your class. ----
const text = (run) => run.map(({ room, name }) => `${room}=${name ?? "-"}`).join(" ") || "empty";

function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const rooms = new RoomLevels(...lines[1].split(" ").map(Number));
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, ...words] = line.split(" ");
    if (kind === "flush") {
      const run = words.map((word) => {
        const [room, name] = word.split("=");
        return { room: Number(room), name: name === "-" ? null : name };
      });
      rooms.flush(run);
    }
    const levels = [...rooms.levels];
    while (levels.length > 0 && levels.at(-1).length === 0) levels.pop();
    if (levels.length === 0) out.push("empty");
    else if (kind === "flush") out.push(levels.map((run) => run.length).join(" "));
    else levels.forEach((run, i) => out.push(`${i + 1}: ${text(run)}`));
  }
  console.log(out.join("\n"));
}

main();
