const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function push(top, value, letter) {
  if (value > top[0]) {
    if (letter !== top[1]) {
      top[2] = top[0];
      top[3] = top[1];
    }
    top[0] = value;
    top[1] = letter;
  } else if (value > top[2] && letter !== top[1]) {
    top[2] = value;
    top[3] = letter;
  }
}

function variedPlan(score, a, b) {
  const column = Array.from({ length: b.length }, () => [0, "", 0, ""]);
  let answer = 0;
  for (const x of a) {
    const left = [0, "", 0, ""];
    for (let j = 0; j < b.length; j++) {
      const old = column[j];
      let value = 0;
      if (x === b[j]) value = score[x.charCodeAt(0) - 97] + (left[1] !== x ? left[0] : left[2]);
      push(left, old[0], old[1]);
      push(left, old[2], old[3]);
      if (value > 0) push(old, value, x);
      if (value > answer) answer = value;
    }
  }
  return answer;
}

console.log(variedPlan(data.slice(0, 26).map(Number), data[26], data[27]));
