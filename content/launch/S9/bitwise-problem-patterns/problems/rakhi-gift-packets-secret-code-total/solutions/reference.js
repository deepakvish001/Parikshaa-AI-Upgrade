const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i] is the old number of packet i + 1. Return [count of codes, smallest code or -1].
function secretCodes(n, S, a) {
  const column = new Array(30).fill(0);
  for (const v of a)
    for (let b = 0; b < 30; b++) column[b] += (v >> b) & 1;
  let ways = new Float64Array(n + 1), smallest = new Float64Array(n + 1);
  let nextWays = new Float64Array(n + 1), nextSmallest = new Float64Array(n + 1);
  let live = [0];
  ways[0] = 1;
  let rest = S;
  for (let b = 0; b < 30; b++) {
    const want = rest % 2;
    rest = Math.floor(rest / 2);
    const nextLive = [];
    for (const carry of live) {
      for (let one = 0; one < 2; one++) {
        const total = carry + (one ? n - column[b] : column[b]);
        if (total % 2 !== want) continue;
        const key = total >> 1;
        const code = smallest[carry] + one * 2 ** b;
        if (nextWays[key] === 0) {
          nextLive.push(key);
          nextSmallest[key] = code;
        } else if (code < nextSmallest[key]) {
          nextSmallest[key] = code;
        }
        nextWays[key] += ways[carry];
      }
      ways[carry] = 0;
    }
    [ways, nextWays] = [nextWays, ways];
    [smallest, nextSmallest] = [nextSmallest, smallest];
    live = nextLive;
  }
  if (rest > n || ways[rest] === 0) return [0, -1];
  return [ways[rest], smallest[rest]];
}

console.log(secretCodes(data[0], data[1], data.slice(2)).join(" "));
