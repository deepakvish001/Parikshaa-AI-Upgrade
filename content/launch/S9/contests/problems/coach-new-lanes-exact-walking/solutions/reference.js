const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return p[1..n] (as a 0-based array), or null if impossible.
function newLanes(n, s) {
  if (s % 2 !== 0 || s > Math.floor((n * n) / 2)) return null;
  const p = [];
  for (let i = 0; i < n; i++) p.push(i + 1);
  let left = s / 2;
  for (let i = 0; left > 0; i++) {
    const step = Math.min(left, n - 1 - 2 * i);
    [p[i], p[i + step]] = [p[i + step], p[i]];
    left -= step;
  }
  return p;
}

const p = newLanes(data[0], data[1]);
console.log(p === null ? "-1" : p.join(" "));
