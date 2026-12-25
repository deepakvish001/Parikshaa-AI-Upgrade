const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// minutes: [l, r, v]. questions: [p, s, e]. Return the answers in the order of the questions.
function emptyMinutes(people, minutes, questions) {
  // TODO: your code here
  return questions.map(() => 0);
}

const [n, w, d, c, h] = data;
const row = (i) => data.slice(5 + n + 3 * i, 8 + n + 3 * i);
const plan = Array.from({ length: w }, (_, j) => row(j));
const minutes = Array.from({ length: w * d }, (_, j) => plan[j % w]);
const questions = [];
for (let i = 0; i < c; i++) {
  const [p, s, e] = row(w + i);
  for (let j = 0; j < h; j++) questions.push([p + j, s, e]);
}
console.log(emptyMinutes(data.slice(5, 5 + n), minutes, questions).join("\n"));
