const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the picked places (from 1) that turn s into t, or null if it cannot be done.
function matchRows(s, t) {
  const settle = (word) => {
    const row = Array.from(word, Number);
    const picks = [];
    let first = 0;
    let count = 0;
    for (let p = 0; p < row.length; p++) {
      if (row[p]) continue;
      let q = p;
      const top = count ? first + count - 1 : -1;
      while (q - 2 > top) {
        row[q - 2] ^= 1;
        row[q] ^= 1;
        picks.push(q);
        q -= 2;
      }
      if (count === 0) {
        first = q;
        count = 1;
      } else if (q - top === 1) {
        count++;
      } else {
        row[top] ^= 1;
        row[q] ^= 1;
        picks.push(q);
        count--;
      }
    }
    return [count ? count * 2 + first : 0, picks];
  };
  const [formS, picks] = settle(s);
  const [formT, back] = settle(t);
  if (formS !== formT) return null;
  return picks.concat(back.reverse());
}

const out = [];
let at = 1;
for (let q = 0; q < Number(data[0]); q++) {
  const picks = matchRows(data[at + 1], data[at + 2]);
  at += 3;
  out.push(picks === null ? "-1" : [picks.length, ...picks].join(" "));
}
console.log(out.join("\n"));
