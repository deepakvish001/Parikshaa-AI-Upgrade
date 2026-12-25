const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countCharts(n, marks) {
  const mod = 1000000007;
  const length = new Int32Array(n);
  const ways = new Int32Array(n);
  let longest = 0;
  for (let i = 0; i < n; i++) {
    let best = 1;
    let total = 1;
    for (let j = 0; j < i; j++) {
      if (marks[j] >= marks[i]) continue;
      const reach = length[j] + 1;
      if (reach > best) {
        best = reach;
        total = ways[j];
      } else if (reach === best) {
        total = (total + ways[j]) % mod;
      }
    }
    length[i] = best;
    ways[i] = total;
    longest = Math.max(longest, best);
  }
  let answer = 0;
  for (let i = 0; i < n; i++) if (length[i] === longest) answer = (answer + ways[i]) % mod;
  return answer;
}

console.log(countCharts(data[0], data.slice(1)));
