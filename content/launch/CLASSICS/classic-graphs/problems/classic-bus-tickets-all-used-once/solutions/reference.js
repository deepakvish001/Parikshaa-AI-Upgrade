const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// tickets is an array of [start, end] name pairs. Return the n + 1 stops in order.
function planTrip(tickets) {
  const ahead = new Map();
  for (const [start, end] of tickets) {
    if (!ahead.has(start)) ahead.set(start, []);
    ahead.get(start).push(end);
  }
  for (const ends of ahead.values()) ends.sort().reverse();
  const stack = ["depot"];
  const done = [];
  while (stack.length > 0) {
    const ends = ahead.get(stack[stack.length - 1]);
    if (ends && ends.length > 0) stack.push(ends.pop());
    else done.push(stack.pop());
  }
  return done.reverse();
}

const n = Number(data[0]);
const tickets = [];
for (let i = 0; i < n; i++) tickets.push([data[2 * i + 1], data[2 * i + 2]]);
console.log(planTrip(tickets).join(" "));
