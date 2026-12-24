const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// corridor i joins a[i] and b[i]. Return how many rooms need a prefect.
function busyRooms(n, a, b) {
  const doors = new Array(n + 1).fill(0), total = new Array(n + 1).fill(0);
  for (let i = 0; i < a.length; i++) {
    doors[a[i]]++;
    doors[b[i]]++;
  }
  for (let i = 0; i < a.length; i++) {
    total[a[i]] += doors[b[i]];
    total[b[i]] += doors[a[i]];
  }
  let answer = 0;
  for (let r = 1; r <= n; r++) if (doors[r] * doors[r] > total[r]) answer++;
  return answer;
}

const n = data[0], m = data[1];
const a = [], b = [];
for (let i = 0; i < m; i++) {
  a.push(data[2 + 2 * i]);
  b.push(data[3 + 2 * i]);
}
console.log(busyRooms(n, a, b));
