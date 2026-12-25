const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function daysSince(n, temp) {
  const last = new Map();
  const answer = new Array(n);
  for (let i = 0; i < n; i++) {
    answer[i] = last.has(temp[i]) ? i - last.get(temp[i]) : -1;
    last.set(temp[i], i);
  }
  return answer;
}

const n = data[0];
console.log(daysSince(n, data.slice(1, 1 + n)).join(" "));
