const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the cards of all rooms after k Sundays.
function cardsAfter(cards, closed, k) {
  const rooms = [];
  for (let i = 0; i < cards.length; i++) if (closed[i] === 0) rooms.push(i);
  const result = cards.slice();
  const m = rooms.length;
  for (let i = 0; i < m; i++) result[rooms[(i + (k % m)) % m]] = cards[rooms[i]];
  return result;
}

const n = data[0], k = data[1];
console.log(cardsAfter(data.slice(2, 2 + n), data.slice(2 + n), k).join(" "));
