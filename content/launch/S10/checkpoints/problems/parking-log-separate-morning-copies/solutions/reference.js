const s = require("fs").readFileSync(0, "utf8").trim();

function separateCopies(s) {
  const n = s.length;
  const z = new Int32Array(n);
  z[0] = n;
  for (let i = 1, left = 0, right = 0; i < n; i++) {
    let m = 0;
    if (i < right) m = Math.min(z[i - left], right - i);
    while (i + m < n && s[m] === s[i + m]) m++;
    z[i] = m;
    if (i + m > right) {
      left = i;
      right = i + m;
    }
  }
  const ending = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < n; i++) ending[z[i]].push(i);
  const link = new Int32Array(n + 1);
  for (let i = 0; i <= n; i++) link[i] = i;
  const alive = (i) => {
    while (link[i] !== i) {
      link[i] = link[link[i]];
      i = link[i];
    }
    return i;
  };
  const answers = [];
  for (let k = 1; k <= n; k++) {
    for (const i of ending[k - 1]) link[i] = i + 1;
    let copies = 0;
    for (let at = 0; at < n;) {
      copies++;
      at = alive(Math.min(n, at + k));
    }
    answers.push(copies);
  }
  return answers;
}

console.log(separateCopies(s).join(" "));
