const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function wetStretches(diary) {
  const n = diary.length;
  const seen = new Int32Array(2 * n + 1);
  let total = n, below = 0, answer = 0;
  seen[total] = 1;
  for (const day of diary) {
    if (day === "R") {
      below += seen[total];
      total++;
    } else {
      total--;
      below -= seen[total];
    }
    answer += below;
    seen[total]++;
  }
  return answer;
}

console.log(String(wetStretches(data[1])));
