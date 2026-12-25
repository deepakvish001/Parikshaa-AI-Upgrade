const note = require("fs").readFileSync(0, "utf8").trim();

// note is the folded route. Return [largest distance, end x, end y].
function farthest(note) {
  const signs = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
  const units = { N: [0, 1], S: [0, -1], E: [1, 0], W: [-1, 0] };
  const stack = [];
  let x = 0;
  let y = 0;
  let count = 0;
  let peak = [0, 0, 0, 0];
  for (const ch of note) {
    if (ch >= "0" && ch <= "9") {
      count = count * 10 + Number(ch);
      continue;
    }
    let times = count || 1;
    count = 0;
    if (ch === "(") {
      stack.push([x, y, peak, times]);
      x = 0;
      y = 0;
      peak = [0, 0, 0, 0];
      continue;
    }
    let dx;
    let dy;
    let inner;
    if (ch === ")") {
      [dx, dy, inner] = [x, y, peak];
      [x, y, peak, times] = stack.pop();
    } else {
      [dx, dy] = units[ch];
      inner = signs.map(([a, b]) => Math.max(0, a * dx + b * dy));
    }
    for (let i = 0; i < 4; i++) {
      const [a, b] = signs[i];
      const last = Math.max(0, (times - 1) * (a * dx + b * dy));
      peak[i] = Math.max(peak[i], a * x + b * y + inner[i] + last);
    }
    x += times * dx;
    y += times * dy;
  }
  return [Math.max(...peak), x, y];
}

console.log(farthest(note).join(" "));
