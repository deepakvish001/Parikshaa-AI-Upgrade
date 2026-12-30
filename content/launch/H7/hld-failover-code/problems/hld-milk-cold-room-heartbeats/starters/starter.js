class Watch {
  constructor(rooms, suspect, down, back) {
    // TODO: the settings, and what you keep for each room
  }

  beat(now, room, sent) {
  }

  state(now, room) {
    return "up";
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const watch = new Watch(lines[2].split(" "), ...lines[1].split(" ").map(Number));
  const out = [];
  for (const line of lines.slice(3)) {
    const [kind, now, room, sent] = line.split(" ");
    if (kind === "beat") watch.beat(Number(now), room, Number(sent));
    else out.push(`${room} ${watch.state(Number(now), room)}`);
  }

  console.log(out.join("\n"));
}

main();
