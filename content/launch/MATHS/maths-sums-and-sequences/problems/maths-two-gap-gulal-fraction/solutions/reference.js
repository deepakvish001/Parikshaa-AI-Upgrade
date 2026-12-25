const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function common(x, y) {
  while (y) {
    const rest = x % y;
    x = y;
    y = rest;
  }
  return x;
}

// Return [p, q]: the sum of 2 / (k (k + 2)) for a <= k <= b in lowest terms.
function gulal(a, b) {
  const front = a * (a + 1);
  const back = (b + 1) * (b + 2);
  const p = (2 * a + 1) * back - (2 * b + 3) * front;
  const q = front * back;
  const g = common(p, q);
  return [p / g, q / g];
}

const out = [];
for (let i = 0; i < data[0]; i++) {
  out.push(gulal(data[1 + 2 * i], data[2 + 2 * i]).join(" "));
}
console.log(out.join("\n"));
