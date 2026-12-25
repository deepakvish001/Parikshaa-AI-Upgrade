const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return [rooms with a packet, final room].
function trolleyRun(n, commands) {
  const packet = new Uint8Array(n + 1);
  let room = 1, step = 1, total = 0;
  for (const cmd of commands) {
    if (cmd === "T") {
      step = -step;
    } else if (cmd === "D") {
      packet[room] ^= 1;
      total += packet[room] ? 1 : -1;
    } else if (n > 1) {
      if (room + step < 1 || room + step > n) step = -step;
      room += step;
    }
  }
  return [total, room];
}

console.log(trolleyRun(Number(data[0]), data[1]).join(" "));
