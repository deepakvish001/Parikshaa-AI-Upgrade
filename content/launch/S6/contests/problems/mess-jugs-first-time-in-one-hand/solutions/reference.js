const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// nxt[i] is the habit of student i (index 0 is unused). Return [second, student], or null for never.
function firstMeeting(nxt, questions) {
  const up = [Int32Array.from(nxt)];
  for (let j = 1; j < 17; j++) {
    const last = up[j - 1];
    up.push(last.map((x) => last[x]));
  }
  return questions.map(([a, b]) => {
    if (a === b) return [0, a];
    let x = a, y = b, second = 0;
    for (let j = 16; j >= 0; j--) {
      if (up[j][x] !== up[j][y]) {
        x = up[j][x];
        y = up[j][y];
        second += 1 << j;
      }
    }
    return nxt[x] === nxt[y] ? [second + 1, nxt[x]] : null;
  });
}

const n = data[0];
const nxt = [0, ...data.slice(2, 2 + n)];
const questions = [];
for (let i = 2 + n; i < data.length; i += 2) questions.push([data[i], data[i + 1]]);
console.log(firstMeeting(nxt, questions).map((m) => (m ? m.join(" ") : "-1")).join("\n"));
