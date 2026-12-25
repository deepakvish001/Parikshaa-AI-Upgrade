const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// start[i], end[i] are request i. Return 1 (accepted) or 0 for each request.
function acceptBookings(start, end) {
  const taken = [];
  const twice = [];
  const answer = [];
  for (let i = 0; i < start.length; i++) {
    const s = start[i];
    const e = end[i];
    let fine = 1;
    for (const [a, b] of twice) {
      if (s < b && a < e) {
        fine = 0;
        break;
      }
    }
    if (fine) {
      for (const [a, b] of taken) {
        if (s < b && a < e) twice.push([Math.max(s, a), Math.min(e, b)]);
      }
      taken.push([s, e]);
    }
    answer.push(fine);
  }
  return answer;
}

const n = data[0];
const start = [];
const end = [];
for (let i = 0; i < n; i++) {
  start.push(data[2 * i + 1]);
  end.push(data[2 * i + 2]);
}
console.log(acceptBookings(start, end).map((f) => (f ? "YES" : "NO")).join("\n"));
