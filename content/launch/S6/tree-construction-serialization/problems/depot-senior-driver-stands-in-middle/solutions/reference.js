const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return for every place the place of the boss (places start at 1).
function bossSeats(years) {
  const n = years.length;
  const table = [years];
  for (let width = 1; 2 * width <= n; width *= 2) {
    const last = table[table.length - 1];
    const row = new Int32Array(n - 2 * width + 1);
    for (let i = 0; i < row.length; i++) row[i] = Math.max(last[i], last[i + width]);
    table.push(row);
  }
  const seats = new Map();
  years.forEach((v, i) => {
    if (!seats.has(v)) seats.set(v, []);
    seats.get(v).push(i);
  });
  const below = (places, value) => {
    let from = 0;
    let to = places.length;
    while (from < to) {
      const mid = (from + to) >> 1;
      if (places[mid] < value) from = mid + 1;
      else to = mid;
    }
    return from;
  };
  const boss = new Array(n).fill(0);
  const groups = [[0, n - 1, 0]];
  while (groups.length) {
    const [lo, hi, above] = groups.pop();
    const level = 31 - Math.clz32(hi - lo + 1);
    const top = Math.max(table[level][lo], table[level][hi - (1 << level) + 1]);
    const places = seats.get(top);
    const head = places[(below(places, lo) + below(places, hi + 1) - 1) >> 1];
    boss[head] = above;
    if (head < hi) groups.push([head + 1, hi, head + 1]);
    if (lo < head) groups.push([lo, head - 1, head + 1]);
  }
  return boss;
}

console.log(bossSeats(data.slice(1)).join(" "));
