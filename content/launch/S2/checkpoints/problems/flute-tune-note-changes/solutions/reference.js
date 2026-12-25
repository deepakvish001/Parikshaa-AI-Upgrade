const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function noteChanges(s) {
  let changes = 0;
  for (let i = 1; i < s.length; i++) {
    if (s[i] !== s[i - 1]) changes++;
  }
  return changes;
}

console.log(noteChanges(data[0]));
