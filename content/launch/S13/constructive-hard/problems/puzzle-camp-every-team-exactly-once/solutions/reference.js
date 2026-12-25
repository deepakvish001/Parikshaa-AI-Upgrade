const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// firstDay holds n children, team after team. Return the other days in the same form.
function campPlan(n, k, firstDay) {
  const choose = (a, b) => {
    if (b < 0 || b > a) return 0;
    let ways = 1;
    for (let i = 1; i <= b; i++) ways = Math.min(Math.round((ways * (a - b + i)) / i), 1e9);
    return ways;
  };
  const groups = n / k;
  const days = choose(n - 1, k - 1);
  const kind = Array.from({ length: days }, () => new Array(groups).fill(0)); // half team at each place
  const teams = Array.from({ length: days }, () => Array.from({ length: groups }, () => []));
  const size = [0]; // size[s] = children in half team s
  for (let child = 0; child < n; child++) {
    const room = size.map((s) => (s < k ? choose(n - child - 1, k - 1 - s) : 0));
    const taken = size.map(() => []);
    const pick = new Array(days).fill(-1);
    for (let d = 0; d < days; d++) {
      let best = -1;
      let spare = 0;
      for (const s of kind[d]) {
        if (room[s] - taken[s].length > spare) {
          best = s;
          spare = room[s] - taken[s].length;
        }
      }
      pick[d] = best;
      if (best >= 0) taken[best].push(d);
    }
    for (let start = 0; start < days; start++) {
      if (pick[start] >= 0) continue;
      const came = new Map(); // half team -> the day that asked for it
      const queue = [start];
      let free = -1;
      for (let i = 0; i < queue.length && free < 0; i++) {
        for (const s of kind[queue[i]]) {
          if (came.has(s) || room[s] === 0) continue;
          came.set(s, queue[i]);
          if (taken[s].length < room[s]) {
            free = s;
            break;
          }
          for (const d of taken[s]) queue.push(d);
        }
      }
      while (free >= 0) {
        const d = came.get(free);
        const old = pick[d];
        pick[d] = free;
        taken[free].push(d);
        if (old >= 0) taken[old].splice(taken[old].indexOf(d), 1);
        free = old;
      }
    }
    const grown = new Map();
    for (let d = 0; d < days; d++) {
      const s = pick[d];
      if (!grown.has(s)) {
        grown.set(s, size.length);
        size.push(size[s] + 1);
      }
      const place = kind[d].indexOf(s);
      kind[d][place] = grown.get(s);
      teams[d][place].push(child);
    }
  }
  const name = new Array(n);
  teams[0].flat().forEach((c, i) => (name[c] = firstDay[i]));
  return teams.slice(1).map((day) => day.flat().map((c) => name[c]));
}

const plan = campPlan(data[0], data[1], data.slice(2));
console.log([plan.length, ...plan.map((day) => day.join(" "))].join("\n"));
