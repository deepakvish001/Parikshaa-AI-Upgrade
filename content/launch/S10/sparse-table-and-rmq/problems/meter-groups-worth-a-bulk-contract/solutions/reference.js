const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function common(x, y) {
  while (y !== 0) [x, y] = [y, x % y];
  return x;
}

// Return the number of groups whose gcd times length is at least t.
function countGroups(a, t) {
  let blocks = [];
  let total = 0;
  for (let r = 0; r < a.length; r++) {
    const fresh = [];
    blocks.push([a[r], r, r]);
    for (const [g, first, last] of blocks) {
      const h = common(g, a[r]);
      const top = fresh[fresh.length - 1];
      if (top && top[0] === h) top[2] = last;
      else fresh.push([h, first, last]);
    }
    blocks = fresh;
    for (const [g, first, last] of blocks) {
      const limit = Math.min(last, r - Math.ceil(t / g) + 1);
      if (limit >= first) total += limit - first + 1;
    }
  }
  return total;
}

const [n, t] = data;
console.log(String(countGroups(data.slice(2, 2 + n), t)));
