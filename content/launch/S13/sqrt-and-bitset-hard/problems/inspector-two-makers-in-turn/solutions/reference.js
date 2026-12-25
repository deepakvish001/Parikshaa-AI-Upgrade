const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function firstFrom(list, x) {
  let lo = 0, hi = list.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (list[mid] < x) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

// maker[i] is the company of signal i + 1; a ride is [l, r, a, b]. Return the answers in order.
function signalsChecked(n, maker, rides) {
  const where = Array.from({ length: n + 1 }, () => []);
  maker.forEach((x, i) => where[x].push(i + 1));
  const groups = new Map();
  rides.forEach(([, , a, b], number) => {
    const sa = where[a].length, sb = where[b].length;
    const swap = sa > sb || (sa === sb && a > b);
    const key = swap ? b * (n + 1) + a : a * (n + 1) + b;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(number);
  });
  const answers = new Array(rides.length).fill(0);
  const spot = new Int32Array(n), gaps = new Int32Array(n);
  for (const [key, numbers] of groups) {
    const few = Math.floor(key / (n + 1)), many = key % (n + 1);
    const small = where[few], large = where[many];
    let full = 0, before = 0;
    for (let t = 0; t < small.length; t++) {
      const here = firstFrom(large, small[t]);
      if (here !== before) {
        full++;
        before = here;
      }
      spot[t] = here;
      gaps[t] = full;
    }
    for (const number of numbers) {
      const [l, r, a] = rides[number];
      const left = firstFrom(large, l), right = firstFrom(large, r + 1);
      const i = firstFrom(small, l), j = firstFrom(small, r + 1) - 1;
      if (i > j) {
        answers[number] = a === many && left < right ? 1 : 0;
        continue;
      }
      const starts = left < spot[i];
      const runs = 1 + 2 * (gaps[j] - gaps[i]) + (starts ? 1 : 0) + (spot[j] < right ? 1 : 0);
      const first = starts ? many : few;
      answers[number] = first === a ? runs : runs - 1;
    }
  }
  return answers;
}

const [n, q] = data;
const maker = data.slice(2, 2 + n);
const rides = [];
for (let x = 0, at = 2 + n; x < q; x++, at += 4) rides.push(data.slice(at, at + 4));
console.log(signalsChecked(n, maker, rides).join("\n"));
