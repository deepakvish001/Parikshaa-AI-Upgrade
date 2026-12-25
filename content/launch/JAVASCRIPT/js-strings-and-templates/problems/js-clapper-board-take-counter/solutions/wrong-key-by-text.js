const data = require("fs").readFileSync(0, "utf8").split("\n");
const takes = new Map();

function slate(strings, ...values) {
  const key = strings.raw.join("?");
  const k = (takes.get(key) || 0) + 1;
  takes.set(key, k);
  let text = strings.raw[0];
  for (let i = 0; i < values.length; i++) text += values[i] + strings.raw[i + 1];
  return `take ${k} | ${text}`;
}

const q = Number(data[0]);
const out = [];
for (let i = 1; i <= q; i++) {
  const [place, a, b, c] = data[i].split("|");
  if (place === "1") out.push(slate`scene ${a} shot ${b}`);
  else if (place === "2") out.push(slate`scene ${a} shot ${b}`);
  else if (place === "3") out.push(slate`C:\reels\new\take_${a}`);
  else if (place === "4") out.push(slate`\n marks a new line, ${a}`);
  else if (place === "5") out.push(slate`cut!`);
  else out.push(slate`${a}${b}${c}`);
}
console.log(out.join("\n"));
