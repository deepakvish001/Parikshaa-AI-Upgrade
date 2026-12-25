const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// roads holds [u, v]. Return the number of pairs.
function closingPairs(n, roads) {
  // crossing v is split: enter 2v, leave 2v + 1; arc e and its back arc e ^ 1
  const many = 9, start = 2, goal = 2 * n + 1;
  const near = Array.from({ length: 2 * n + 2 }, () => []), to = [], room = [];
  const arc = (a, b, c) => {
    near[a].push(to.length);
    to.push(b);
    room.push(c);
    near[b].push(to.length);
    to.push(a);
    room.push(0);
  };
  for (let v = 1; v <= n; v++) arc(2 * v, 2 * v + 1, v === 1 || v === n ? many : 1); // arc number 2v - 2
  for (const [u, v] of roads) arc(2 * u + 1, 2 * v, many);
  const addRoute = () => {
    const came = new Int32Array(goal + 1).fill(-1), todo = [start];
    came[start] = 0;
    for (let i = 0; i < todo.length; i++) {
      for (const e of near[todo[i]]) {
        if (!room[e] || came[to[e]] >= 0) continue;
        came[to[e]] = e;
        todo.push(to[e]);
      }
    }
    if (came[goal] < 0) return false;
    for (let a = goal; a !== start; a = to[came[a] ^ 1]) {
      room[came[a]]--;
      room[came[a] ^ 1]++;
    }
    return true;
  };
  let used = [];
  // one route of the flow, without the depot, the airport and unbreakable crossings
  const followRoute = () => {
    const line = [];
    let a = start;
    while (a !== goal) {
      const e = near[a].find((x) => x % 2 === 0 && used[x + 1] > 0);
      used[e + 1]--;
      if (a % 2 === 0 && room[e] === 0) line.push(a / 2);
      a = to[e];
    }
    return line;
  };
  // everything new that can be reached from a in the network that is left
  const spread = (a, seen) => {
    if (seen[a]) return [];
    seen[a] = 1;
    const fresh = [a];
    for (let i = 0; i < fresh.length; i++) {
      for (const e of near[fresh[i]]) {
        if (!room[e] || seen[to[e]]) continue;
        seen[to[e]] = 1;
        fresh.push(to[e]);
      }
    }
    return fresh;
  };
  addRoute();
  used = room.slice();
  const around = new Uint8Array(goal + 1);
  let alone = 0;
  spread(start, around);
  for (const v of followRoute()) {
    if (around[2 * v + 1]) continue;
    alone++; // nothing goes around v
    room[2 * v - 2] = many;
    spread(2 * v + 1, around);
  }
  let total = alone * (n - 2 - alone) + (alone * (alone - 1)) / 2;
  addRoute();
  if (addRoute()) return total;
  used = room.slice();
  const lines = [followRoute(), followRoute()];
  const side = new Int32Array(n + 1).fill(-1), place = new Int32Array(n + 1);
  lines.forEach((line, s) => {
    line.forEach((v, i) => {
      side[v] = s;
      place[v] = i + 1;
    });
  });
  const limits = lines.map((line) => {
    const seen = new Uint8Array(goal + 1), deep = [0, 0];
    const note = (a) => {
      if (a === goal) deep[0] = deep[1] = n;
      else if (a % 2 === 0 && side[a / 2] >= 0) deep[side[a / 2]] = Math.max(deep[side[a / 2]], place[a / 2]);
    };
    spread(start, seen).forEach(note);
    return line.map((v) => {
      spread(2 * v, seen).forEach(note);
      return deep.slice();
    });
  });
  const good = [0]; // good[j]: how many of the first j places of Q can be cut
  limits[1].forEach((x, j) => good.push(good[j] + (x[1] <= j + 1 ? 1 : 0)));
  let high = 0;
  limits[0].forEach(([own, reach], k) => {
    while (high < limits[1].length && limits[1][high][0] <= k + 1) high++;
    const low = Math.max(reach, 1);
    if (own <= k + 1 && low <= high) total += good[high] - good[low - 1];
  });
  return total;
}

const roads = [];
for (let i = 0; i < data[1]; i++) roads.push([data[2 * i + 2], data[2 * i + 3]]);
console.log(closingPairs(data[0], roads));
