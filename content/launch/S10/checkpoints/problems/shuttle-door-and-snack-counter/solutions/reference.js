const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function luckyMinute(a, u, b, v, k) {
  const openBefore = (x) => Math.floor(x / b) * v + Math.min(x % b, v);
  let g = a, r = b;
  while (r !== 0) [g, r] = [r, g % r];
  const stays = b / g;
  let total = 0;
  for (let i = 0; i < stays; i++) total += openBefore(i * a + u) - openBefore(i * a);
  const full = Math.floor((k - 1) / total);
  let left = (k - 1) % total;
  for (let i = 0; i < stays; i++) {
    const first = openBefore(i * a);
    const here = openBefore(i * a + u) - first;
    if (left < here) {
      const index = first + left;
      return BigInt(full) * BigInt(stays * a) + BigInt(Math.floor(index / v) * b + (index % v));
    }
    left -= here;
  }
  return -1;
}

const [a, u, b, v, k] = data;
console.log(String(luckyMinute(a, u, b, v, k)));
