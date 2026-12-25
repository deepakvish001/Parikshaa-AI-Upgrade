const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// up[i], load[i], ride[i] for i = 2..n. Return the answers at places 1..n.
function finishTimes(n, up, load, ride) {
  const kids = Array.from({ length: n + 1 }, () => []);
  for (let i = 2; i <= n; i++) kids[up[i]].push(i);
  const down = new Array(n + 1).fill(0);
  const above = new Array(n + 1).fill(0);
  const answer = new Array(n + 1).fill(0);
  const sledges = (v) => kids[v].map((c) => [ride[c] + down[c], load[c], c]);
  const byRest = (x, y) => y[0] - x[0];
  for (let v = n; v >= 1; v--) {
    let clock = 0;
    for (const [rest, s] of sledges(v).sort(byRest)) {
      clock += s;
      down[v] = Math.max(down[v], clock + rest);
    }
  }
  for (let v = 1; v <= n; v++) {
    const items = sledges(v);
    if (v > 1) items.push([above[v], load[v], 0]);
    items.sort(byRest);
    const before = [0];
    let clock = 0;
    for (const [rest, s] of items) {
      clock += s;
      before.push(Math.max(before[before.length - 1], clock + rest));
    }
    answer[v] = before[items.length];
    let after = 0;
    for (let i = items.length - 1; i >= 0; i--) {
      const [rest, s, c] = items[i];
      if (c) above[c] = ride[c] + Math.max(before[i], after - s);
      after = Math.max(after, clock + rest);
      clock -= s;
    }
  }
  return answer;
}

const n = data[0];
const up = [0, 0];
const load = [0, 0];
const ride = [0, 0];
for (let i = 2; i <= n; i++) {
  up.push(data[3 * i - 5]);
  load.push(data[3 * i - 4]);
  ride.push(data[3 * i - 3]);
}
console.log(finishTimes(n, up, load, ride).slice(1).join("\n"));
