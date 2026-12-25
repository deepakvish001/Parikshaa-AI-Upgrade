const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// s[i] is the substitute of product i (1..n); stock[i] is "1" or "0". Return n answers.
function finalItem(n, s, stock) {
  const answer = new Int32Array(n + 1);
  const place = new Int32Array(n + 1).fill(-1);
  const path = [];
  for (let start = 1; start <= n; start++) {
    path.length = 0;
    let x = start;
    while (!answer[x] && stock[x] === "0" && place[x] < 0) {
      place[x] = path.length;
      path.push(x);
      x = s[x];
    }
    let found;
    if (answer[x]) {
      found = answer[x];
    } else if (stock[x] === "1") {
      found = answer[x] = x;
    } else {
      found = -(path.length - place[x]);
    }
    for (const v of path) answer[v] = found;
  }
  return Array.from(answer.subarray(1));
}

const n = Number(data[0]);
const s = [0];
for (let i = 1; i <= n; i++) s.push(Number(data[i]));
const stock = "0" + data[n + 1];
console.log(finalItem(n, s, stock).join(" "));
