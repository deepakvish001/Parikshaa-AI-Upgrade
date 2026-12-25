const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// dirs[i] is the choice of seat i + 1. Return the seat, or 0.
function whereIsChit(n, s, t, dirs) {
  let at = s - 1;
  while (t > 0) {
    const to = at + (dirs[at] === "R" ? 1 : -1);
    if (to < 0 || to >= n) return 0;
    if (dirs[to] !== dirs[at]) return (t % 2 === 1 ? to : at) + 1;
    at = to;
    t--;
  }
  return at + 1;
}

console.log(whereIsChit(Number(data[0]), Number(data[1]), Number(data[2]), data[3]));
