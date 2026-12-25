const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// rows[i - 2][j - 1] is the gauge between stations j < i. Return the order.
function tourOrder(n, rows) {
  const gauge = (a, b) => rows[Math.max(a, b) - 2][Math.min(a, b) - 1];
  const line = [1];
  let turn = 0;
  for (let v = 2; v <= n; v++) {
    const s = line[turn];
    if (gauge(s, v) === "B") {
      line.splice(turn + 1, 0, v);
      turn++;
      if (turn + 1 < line.length && gauge(v, line[turn + 1]) === "B") turn++;
    } else {
      line.splice(turn, 0, v);
      if (turn > 0 && gauge(line[turn - 1], v) === "M") turn--;
    }
  }
  return line;
}

const n = Number(data[0]);
console.log(tourOrder(n, data.slice(1)).join(" "));
