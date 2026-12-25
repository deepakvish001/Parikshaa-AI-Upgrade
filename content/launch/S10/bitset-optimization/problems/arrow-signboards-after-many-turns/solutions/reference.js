const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// questions are [s, k] with k as a BigInt
function afterArrows(n, arrows, questions) {
  const move = (table, boards) => {
    const result = new Uint32Array(10);
    for (let w = 0; w < 10; w++) {
      for (let rest = boards[w]; rest !== 0; rest &= rest - 1) {
        const at = (w * 32 + 31 - Math.clz32(rest & -rest)) * 10;
        for (let x = 0; x < 10; x++) result[x] |= table[at + x];
      }
    }
    return result;
  };
  const levels = [new Uint32Array(n * 10)];
  for (const [u, v] of arrows) levels[0][(u - 1) * 10 + ((v - 1) >> 5)] |= 1 << ((v - 1) & 31);
  for (let b = 1; b < 60; b++) {
    const last = levels[b - 1];
    const next = new Uint32Array(n * 10);
    for (let i = 0; i < n; i++) next.set(move(last, last.subarray(i * 10, i * 10 + 10)), i * 10);
    levels.push(next);
  }
  return questions.map(([s, k]) => {
    let boards = new Uint32Array(10);
    boards[(s - 1) >> 5] = 1 << ((s - 1) & 31);
    const bits = k.toString(2);
    for (let b = 0; b < bits.length; b++) if (bits[bits.length - 1 - b] === "1") boards = move(levels[b], boards);
    let total = 0;
    for (let w = 0; w < 10; w++) for (let rest = boards[w]; rest !== 0; rest &= rest - 1) total++;
    return total;
  });
}

const n = Number(data[0]);
const m = Number(data[1]);
const arrows = [];
for (let i = 0; i < m; i++) arrows.push([Number(data[3 + 2 * i]), Number(data[4 + 2 * i])]);
const questions = [];
for (let j = 0; j < Number(data[2]); j++) questions.push([Number(data[3 + 2 * m + 2 * j]), BigInt(data[4 + 2 * m + 2 * j])]);
console.log(afterArrows(n, arrows, questions).join("\n"));
