const lines = require("fs").readFileSync(0, "utf8").split("\n");

// each command is ["ADD", x], ["NEXT", x], ["FLIP"] or ["PLAY"]
function jukebox(commands) {
  const songs = new Int32Array(2 * commands.length + 2);
  let head = commands.length + 1, tail = head, flipped = false;
  const out = [];
  for (const [kind, x] of commands) {
    if (kind === "FLIP") {
      flipped = !flipped;
    } else if (kind === "PLAY") {
      if (head === tail) out.push(-1);
      else if (flipped) out.push(songs[--tail]);
      else out.push(songs[head++]);
    } else if ((kind === "ADD") !== flipped) {
      songs[tail++] = Number(x);
    } else {
      songs[--head] = Number(x);
    }
  }
  out.push(tail - head);
  return out;
}

const q = Number(lines[0]);
const commands = lines.slice(1, q + 1).map((line) => line.trim().split(" "));
console.log(jukebox(commands).join("\n"));
