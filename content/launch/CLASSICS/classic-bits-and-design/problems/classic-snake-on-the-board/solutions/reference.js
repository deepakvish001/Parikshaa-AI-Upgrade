const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// food holds [row, col]. Return the numbers to print.
function playSnake(R, C, food, moves) {
  const body = [0];
  const taken = new Uint8Array(R * C);
  taken[0] = 1;
  let tail = 0;
  let r = 0;
  let c = 0;
  let score = 0;
  const out = [];
  for (const d of moves) {
    r += (d === "D") - (d === "U");
    c += (d === "R") - (d === "L");
    const eats = score < food.length && food[score][0] === r && food[score][1] === c;
    if (!eats) taken[body[tail++]] = 0;
    if (r < 0 || r >= R || c < 0 || c >= C || taken[r * C + c]) {
      out.push(-1);
      break;
    }
    body.push(r * C + c);
    taken[r * C + c] = 1;
    if (eats) score++;
    out.push(score);
  }
  return out;
}

const [R, C, f] = data.slice(0, 3).map(Number);
const food = [];
for (let i = 0; i < f; i++) food.push([Number(data[4 + 2 * i]), Number(data[5 + 2 * i])]);
console.log(playSnake(R, C, food, data[4 + 2 * f]).join("\n"));
