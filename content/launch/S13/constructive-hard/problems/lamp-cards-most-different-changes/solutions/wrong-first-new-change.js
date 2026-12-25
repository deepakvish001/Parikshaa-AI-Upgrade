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
  if (k > 3) {
    const order = [a];
    const used = new Uint8Array(total);
    const seen = new Uint8Array(total);
    used[a] = used[b] = 1;
    let low = 0;
    while (order.length < total - 1) {
      const last = order[order.length - 1];
      while (used[low]) low++;
      let card = low;
      for (let c = low; c < Math.min(total, low + 200); c++) {
        if (!used[c] && !seen[last ^ c]) {
          card = c;
          break;
        }
      }
      used[card] = 1;
      seen[last ^ card] = 1;
      order.push(card);
    }
    order.push(b);
    return order;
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
