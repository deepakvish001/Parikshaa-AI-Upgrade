const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// ahead[i] is the student in front of student i (ahead[0] is not used). Return the number, or -1.
function fromBack(ahead, x, k) {
  const behind = new Int32Array(ahead.length);
  for (let i = 1; i < ahead.length; i++) if (ahead[i]) behind[ahead[i]] = i;
  let at = x;
  while (behind[at]) at = behind[at];
  for (let steps = k - 1; steps && at; steps--) at = ahead[at];
  return at ? at : -1;
}

console.log(fromBack([0].concat(data.slice(3, 3 + data[0])), data[1], data[2]));
