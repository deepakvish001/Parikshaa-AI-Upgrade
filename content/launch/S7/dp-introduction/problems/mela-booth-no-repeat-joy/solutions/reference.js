const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestJoy(joy) {
  let [a, b, c] = [0, 0, 0];
  for (const [x, y, z] of joy) {
    [a, b, c] = [x + Math.max(b, c), y + Math.max(a, c), z + Math.max(a, b)];
  }
  return Math.max(a, b, c);
}

const joy = [];
for (let i = 0; i < data[0]; i++) joy.push(data.slice(1 + 3 * i, 4 + 3 * i));
console.log(bestJoy(joy));
