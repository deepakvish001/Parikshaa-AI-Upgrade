const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function fewestSteps(L, p, q, rooms) {
  const idle = [q, p];
  const value = [Math.abs(p - rooms[0]), Math.abs(q - rooms[0])];
  const start = [0, 0];
  let head = 0, shift = 0;
  for (let i = 1; i < rooms.length; i++) {
    const room = rooms[i];
    let sw = Infinity;
    for (let k = head; k < value.length; k++) sw = Math.min(sw, value[k] + Math.abs(idle[k] - room));
    sw += shift;
    shift += Math.abs(room - rooms[i - 1]);
    idle.push(rooms[i - 1]);
    value.push(sw - shift);
    start.push(i);
    while (i - start[head] + 1 > L) head++;
  }
  let best = Infinity;
  for (let k = head; k < value.length; k++) best = Math.min(best, value[k]);
  return best + shift;
}

const [n, L, p, q] = data;
console.log(String(fewestSteps(L, p, q, data.slice(4, 4 + n))));
