const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const items = [];
for (let i = 0; i < n; i++) {
  const text = data[1 + i];
  let key = 0;
  for (let j = 0; j < text.length; j++) key += text.charCodeAt(j) - 48;
  // Values go up to 10^18, above 2^53, so a Number would lose digits. BigInt keeps them exact.
  items.push({ key, value: BigInt(text), text });
}
items.sort((a, b) => {
  if (a.key !== b.key) return a.key - b.key;
  return a.value < b.value ? -1 : a.value > b.value ? 1 : 0;
});
process.stdout.write(items.map((x) => x.text).join(" ") + "\n");
