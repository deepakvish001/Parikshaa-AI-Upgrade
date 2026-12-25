const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function mixCounts(events) {
  const TOP = 100001;
  const mu = new Int32Array(TOP);
  const count = new Int32Array(TOP);
  const divisors = Array.from({ length: TOP }, () => []);
  mu[1] = 1;
  for (let d = 1; d < TOP; d++) {
    for (let x = 2 * d; x < TOP; x += d) mu[x] -= mu[d];
    for (let x = d; x < TOP; x += d) divisors[x].push(d);
  }
  const prefix = divisors.map((list, d) => {
    const table = [0];
    for (const g of list) table.push(table[table.length - 1] + mu[d / g]);
    return table;
  });
  const answers = [];
  for (const [kind, x, k] of events) {
    if (kind !== 3) {
      for (const d of divisors[x]) count[d] += kind === 1 ? 1 : -1;
      continue;
    }
    let total = 0;
    for (const d of divisors[x]) {
      const list = divisors[d];
      let lo = 0;
      let hi = list.length;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (list[mid] <= k) lo = mid + 1;
        else hi = mid;
      }
      total += count[d] * prefix[d][lo];
    }
    answers.push(total);
  }
  return answers;
}

const events = [];
for (let i = 0, at = 1; i < data[0]; i++) {
  const size = data[at] === 3 ? 3 : 2;
  events.push(data.slice(at, at + size));
  at += size;
}
console.log(mixCounts(events).join("\n"));
