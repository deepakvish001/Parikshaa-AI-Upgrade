const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return, for each word, the number of its circles that are left.
function seenStamps(s, words) {
  let cap = 1;
  for (const w of words) cap += w.length;
  const go = new Int32Array(cap * 26);
  const own = new Int32Array(cap).fill(-1);
  let count = 1;
  words.forEach((w, k) => {
    let v = 0;
    for (let i = 0; i < w.length; i++) {
      const at = v * 26 + w.charCodeAt(i) - 97;
      if (!go[at]) go[at] = count++;
      v = go[at];
    }
    own[v] = k;
  });
  const fail = new Int32Array(count);
  const order = [];
  for (let c = 0; c < 26; c++) if (go[c]) order.push(go[c]);
  for (let h = 0; h < order.length; h++) {
    const v = order[h];
    if (own[v] < 0) own[v] = own[fail[v]];
    for (let c = 0; c < 26; c++) {
      const u = go[v * 26 + c];
      if (u) {
        fail[u] = go[fail[v] * 26 + c];
        order.push(u);
      } else {
        go[v * 26 + c] = go[fail[v] * 26 + c];
      }
    }
  }
  const found = new Int32Array(s.length);
  let state = 0;
  for (let i = 0; i < s.length; i++) {
    state = go[state * 26 + s.charCodeAt(i) - 97];
    found[i] = own[state];
  }
  const result = new Array(words.length).fill(0);
  let left = s.length;
  for (let i = s.length - 1; i >= 0; i--) {
    const k = found[i];
    if (k >= 0 && i - words[k].length + 1 < left) {
      left = i - words[k].length + 1;
      result[k]++;
    }
  }
  return result;
}

function main() {
  const n = Number(data[1]);
  console.log(seenStamps(data[0], data.slice(2, 2 + n)).join(" "));
}
main();
