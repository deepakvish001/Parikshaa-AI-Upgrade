const data = require("fs").readFileSync(0, "utf8").trim();

// Return [length, start] of the longest stretch with twice as many U as C.
function fairStretch(log) {
  const first = new Map([[0, 0]]);
  let total = 0, best = 0, start = 0;
  for (let i = 1; i <= log.length; i++) {
    total += log[i - 1] === "U" ? 1 : -2;
    if (!first.has(total)) first.set(total, i);
    else if (i - first.get(total) > best) {
      best = i - first.get(total);
      start = first.get(total) + 1;
    }
  }
  return [best, start];
}

console.log(fairStretch(data).join(" "));
