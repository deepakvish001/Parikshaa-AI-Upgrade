const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// corridor i joins a[i] and b[i] and takes w[i] seconds. Return the allowed rounds.
function countRounds(n, t, a, b, w) {
  const times = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < a.length; i++) {
    times[a[i]].push(w[i]);
    times[b[i]].push(w[i]);
  }
  let answer = 0;
  for (let room = 1; room <= n; room++) {
    const mine = times[room].sort((x, y) => x - y);
    let low = 0, high = mine.length - 1;
    while (low < high) {
      if (mine[low] + mine[high] <= t) {
        answer += high - low;
        low++;
      } else {
        high--;
      }
    }
  }
  return answer;
}

const n = data[0], m = data[1], t = data[2];
const a = [], b = [], w = [];
for (let i = 0; i < m; i++) {
  a.push(data[3 + 3 * i]);
  b.push(data[4 + 3 * i]);
  w.push(data[5 + 3 * i]);
}
console.log(countRounds(n, t, a, b, w));
