class Watch {
  constructor(rooms, suspect, down, back) {
    Object.assign(this, { suspect, down, back });
    // fell: the second it went down, or null; heard: the sent times that count since then
    this.rooms = new Map(rooms.map((name) => [name, { newest: 0, fell: null, heard: new Set() }]));
  }

  /** The room as it is now: it may have gone down since the last call. */
  settled(now, name) {
    const room = this.rooms.get(name);
    if (room.fell === null && now - room.newest >= this.down) {
      room.fell = room.newest + this.down;
      room.heard.clear();
    }
    return room;
  }

  beat(now, name, sent) {
    const room = this.settled(now, name);
    if (room.fell === null) {
      room.newest = Math.max(room.newest, sent);
      return;
    }
    if (sent <= room.fell) return;
    room.heard.add(sent);
    if (room.heard.size > this.back) room.heard.delete(Math.min(...room.heard));
    const latest = Math.max(...room.heard);
    if (room.heard.size >= this.back && now - latest < this.suspect) {
      room.newest = latest;
      room.fell = null;
    }
  }

  state(now, name) {
    const room = this.settled(now, name);
    if (room.fell !== null) return "down";
    return now - room.newest >= this.suspect ? "suspected" : "up";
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
