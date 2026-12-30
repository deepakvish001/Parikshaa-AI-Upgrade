class RoomLevels {
  constructor(base, grow) {
    this.levels = [];
    // TODO
  }

  flush(run) {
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
