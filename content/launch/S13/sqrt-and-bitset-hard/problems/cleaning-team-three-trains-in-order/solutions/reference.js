const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function setMinutes(row, minutes) {
  for (const t of minutes) row[t >> 5] |= 1 << (t & 31);
}

function ones(x) {
  x -= (x >>> 1) & 0x55555555;
  x = (x & 0x33333333) + ((x >>> 2) & 0x33333333);
  return Math.imul((x + (x >>> 4)) & 0x0f0f0f0f, 0x01010101) >>> 24;
}

// lines[i] has the minutes of line i + 1; a question is [a, b, c, w, v]. Return the list of answers.
function cleaningStarts(T, lines, questions) {
  const words = (T >> 5) + 1;
  const ready = lines.map((minutes) => {
    if (minutes.length <= 200) return null;
    const row = new Int32Array(words);
    setMinutes(row, minutes);
    return row;
  });
  const good = new Int32Array(words + 1);
  const other = new Int32Array(words);
  return questions.map(([a, b, c, w, v]) => {
    good.fill(0);
    if (ready[c - 1]) good.set(ready[c - 1]);
    else setMinutes(good, lines[c - 1]);
    for (const [line, wait] of [[b, v], [a, w]]) {
      let wide = 1;
      while (wide <= wait) {
        const step = Math.min(wide, wait + 1 - wide);
        const far = step >> 5;
        const near = step & 31;
        if (near === 0) {
          for (let i = 0; i + far < words; i++) good[i] |= good[i + far];
        } else {
          const last = words - far;
          let now = good[far];
          for (let i = 0; i < last; i++) {
            const after = good[i + far + 1];
            good[i] |= (now >>> near) | (after << (32 - near));
            now = after;
          }
        }
        wide += step;
      }
      let mine = ready[line - 1];
      if (!mine) {
        other.fill(0);
        setMinutes(other, lines[line - 1]);
        mine = other;
      }
      for (let i = 0; i < words; i++) good[i] &= mine[i];
    }
    let works = 0;
    for (let i = 0; i < words; i++) works += ones(good[i]);
    return works;
  });
}

const [k, T, q] = data;
let at = 3;
const lines = [];
for (let i = 0; i < k; i++) {
  const s = data[at];
  lines.push(data.slice(at + 1, at + 1 + s));
  at += 1 + s;
}
const questions = [];
for (let i = 0; i < q; i++) questions.push(data.slice(at + 5 * i, at + 5 * i + 5));
console.log(cleaningStarts(T, lines, questions).join("\n"));
