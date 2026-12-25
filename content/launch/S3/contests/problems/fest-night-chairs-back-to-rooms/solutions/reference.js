const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// One chair went from fromRoom[i] to toRoom[i]. Return the fewest minutes to restore every room.
function carryMinutes(fromRoom, toRoom) {
  const balance = new Map();
  for (let i = 0; i < fromRoom.length; i++) {
    balance.set(fromRoom[i], (balance.get(fromRoom[i]) || 0) - 1);
    balance.set(toRoom[i], (balance.get(toRoom[i]) || 0) + 1);
  }
  const extra = new Map(), missing = new Map();
  let total = 0, same = 0;
  for (const [room, change] of balance) {
    const level = Math.floor(room / 100);
    if (change > 0) {
      extra.set(level, (extra.get(level) || 0) + change);
      total += change;
    } else if (change < 0) {
      missing.set(level, (missing.get(level) || 0) - change);
    }
  }
  for (const [level, amount] of extra) same += Math.min(amount, missing.get(level) || 0);
  return 3 * total - 2 * same;
}

const fromRoom = [], toRoom = [];
for (let i = 0; i < data[0]; i++) {
  fromRoom.push(data[1 + 2 * i]);
  toRoom.push(data[2 + 2 * i]);
}
console.log(carryMinutes(fromRoom, toRoom));
