const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// money[i] belongs to shop i+1. Return n counts.
function stopsFromEach(n, money) {
  const total = new Array(2 * n + 1).fill(0);
  for (let i = 0; i < 2 * n; i++) total[i + 1] = total[i] + money[i % n];
  const answer = new Array(n).fill(n);
  const st = [];
  for (let i = 2 * n; i >= 0; i--) {
    while (st.length && total[st[st.length - 1]] >= total[i]) st.pop();
    if (i < n && st.length) answer[i] = Math.min(n, st[st.length - 1] - i - 1);
    st.push(i);
  }
  return answer;
}

console.log(stopsFromEach(data[0], data.slice(1)).join(" "));
