const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function meetingEntries(register, questions) {
  const n = register.length;
  const keys = register.slice().sort((a, b) => a - b);
  const when = new Map();
  register.forEach((x, t) => when.set(x, t));
  const table = [keys.map((x) => when.get(x))];
  for (let step = 1; 2 * step <= n; step *= 2) {
    const prev = table[table.length - 1];
    const row = [];
    for (let i = 0; i + 2 * step <= n; i++) row.push(Math.min(prev[i], prev[i + step]));
    table.push(row);
  }
  const place = (value) => {
    let low = 0;
    let high = n - 1;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (keys[mid] < value) low = mid + 1;
      else high = mid;
    }
    return low;
  };
  return questions.map(([a, b]) => {
    const low = place(Math.min(a, b));
    const high = place(Math.max(a, b));
    const level = 31 - Math.clz32(high - low + 1);
    return register[Math.min(table[level][low], table[level][high - (1 << level) + 1])];
  });
}

const n = data[0];
const q = data[1];
const questions = [];
for (let k = 0; k < q; k++) questions.push([data[n + 2 + 2 * k], data[n + 3 + 2 * k]]);
console.log(meetingEntries(data.slice(2, n + 2), questions).join("\n"));
