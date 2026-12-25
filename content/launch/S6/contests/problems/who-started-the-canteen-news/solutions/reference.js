const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// friendship i joins a[i] and b[i]; who[j] first heard at minute[j]. Return the starters in order.
function possibleStarters(n, k, a, b, who, minute) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < a.length; i++) {
    near[a[i]].push(b[i]);
    near[b[i]].push(a[i]);
  }
  const fits = new Int32Array(n + 1);
  for (let j = 0; j < k; j++) {
    const heard = new Int32Array(n + 1).fill(-1);
    heard[who[j]] = 0;
    const line = [who[j]];
    for (let head = 0; head < line.length; head++) {
      const x = line[head];
      for (const y of near[x]) {
        if (heard[y] < 0) {
          heard[y] = heard[x] + 1;
          line.push(y);
        }
      }
    }
    for (const x of line) if (heard[x] === minute[j]) fits[x]++;
  }
  const starters = [];
  for (let x = 1; x <= n; x++) if (fits[x] === k) starters.push(x);
  return starters;
}

const n = data[0], m = data[1], k = data[2];
const a = [], b = [], who = [], minute = [];
for (let i = 0; i < m; i++) {
  a.push(data[3 + 2 * i]);
  b.push(data[4 + 2 * i]);
}
for (let j = 0; j < k; j++) {
  who.push(data[3 + 2 * m + 2 * j]);
  minute.push(data[4 + 2 * m + 2 * j]);
}
const starters = possibleStarters(n, k, a, b, who, minute);
console.log(starters.length);
if (starters.length) console.log(starters.join(" "));
