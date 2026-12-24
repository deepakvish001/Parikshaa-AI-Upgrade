const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the form run of every match.
function formRuns(points) {
  const n = points.length;
  const run = points.map((_, i) => i + 1);
  const none = [], one = [];
  for (let j = n - 1; j >= 0; j--) {
    const value = points[j];
    while (one.length && points[one[one.length - 1]] < value) {
      const i = one.pop();
      run[i] = i - j;
    }
    const moved = [];
    while (none.length && points[none[none.length - 1]] < value) moved.push(none.pop());
    while (moved.length) one.push(moved.pop());
    none.push(j);
  }
  return run;
}

console.log(formRuns(data.slice(1)).join(" "));
