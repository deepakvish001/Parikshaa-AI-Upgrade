/** The tracking service did not answer. */
class TrackDown extends Error {}

class Board {
  constructor(track, timetable, fresh, stale, pause) {
    // TODO: keep what you need
    this.timetable = timetable;
  }

  minutes(now, stop) {
    return [this.timetable.get(stop), "default"];
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const settings = lines[1].split(" ").map(Number);
  const timetable = new Map(lines[2].split(" ").map((word) => word.split("=")).map(([stop, number]) => [stop, Number(number)]));
  let says = {};
  let calls = 0;
  const track = (stop) => {
    calls += 1;
    if (stop !== says.stop || says.answer === "x") throw new TrackDown();
    return Number(says.answer);
  };

  const board = new Board(track, timetable, ...settings);
  const out = [];
  for (const line of lines.slice(3)) {
    const [now, stop, answer] = line.split(" ");
    says = { stop, answer };
    calls = 0;
    const [number, mark] = board.minutes(Number(now), stop);
    out.push(`${stop} ${number} ${mark} ${calls}`);
  }

  console.log(out.join("\n"));
}

main();
