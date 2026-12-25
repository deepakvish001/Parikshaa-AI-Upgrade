const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the line of all 2^k cards as an array.
function cardOrder(k, a, b) {
  const total = 1 << k;
  let rule = total + 1;
  while (true) {
    let x = 1;
    let steps = 0;
    do {
      x *= 2;
      if (x >= total) x ^= rule;
      steps++;
    } while (x > 1 && steps < total);
    if (x === 1 && steps === total - 1) break;
    rule += 2;
  }
  const line = [a];
  let x = a ^ b;
  for (let i = 1; i < total; i++) {
    x *= 2;
    if (x >= total) x ^= rule;
    line.push(x ^ a);
  }
  return line;
}

console.log(cardOrder(data[0], data[1], data[2]).join(" "));
