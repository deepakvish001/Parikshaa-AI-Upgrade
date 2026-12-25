const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// tag[i] is the tag of locker i. Return the fewest moves from 0 to n - 1.
function fewestHops(n, tag) {
  const groups = new Map();
  for (let i = 0; i < n; i++) {
    if (!groups.has(tag[i])) groups.set(tag[i], []);
    groups.get(tag[i]).push(i);
  }
  const moves = new Int32Array(n).fill(-1);
  moves[0] = 0;
  const order = [0];
  for (let head = 0; head < order.length; head++) {
    const i = order[head];
    const near = groups.get(tag[i]) || [];
    groups.delete(tag[i]);
    near.push(i - 1, i + 1);
    for (const j of near) {
      if (j >= 0 && j < n && moves[j] === -1) {
        moves[j] = moves[i] + 1;
        order.push(j);
      }
    }
  }
  return moves[n - 1];
}

const n = data[0];
console.log(fewestHops(n, data.slice(1, 1 + n)));
