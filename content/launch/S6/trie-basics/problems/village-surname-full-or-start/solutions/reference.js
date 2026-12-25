const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function answerRegister(kinds, words) {
  const nxt = [new Map()];
  const end = [false];
  const answers = [];
  for (let i = 0; i < words.length; i++) {
    const ask = kinds[i] === "ask";
    let node = 0;
    for (const ch of words[i]) {
      if (!nxt[node].has(ch)) {
        if (ask) {
          node = -1;
          break;
        }
        nxt[node].set(ch, nxt.length);
        nxt.push(new Map());
        end.push(false);
      }
      node = nxt[node].get(ch);
    }
    if (!ask) end[node] = true;
    else answers.push(node < 0 ? "NONE" : end[node] ? "FULL" : "START");
  }
  return answers;
}

const kinds = [];
const words = [];
for (let i = 1; i + 1 < data.length; i += 2) {
  kinds.push(data[i]);
  words.push(data[i + 1]);
}
console.log(answerRegister(kinds, words).join("\n"));
