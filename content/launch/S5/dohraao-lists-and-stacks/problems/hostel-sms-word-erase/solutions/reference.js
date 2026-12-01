const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function typeMessage(keys) {
  // The message is a stack of characters: keys only ever change its end.
  const msg = [];
  for (const ch of keys) {
    if (ch === "<") {
      if (msg.length > 0) msg.pop(); // backspace; on an empty message nothing happens
    } else if (ch === "^") {
      // Delete the last word: first the spaces at the end, then the letters back to a space.
      // Each character is popped at most once, so the whole message costs O(keys.length).
      while (msg.length > 0 && msg[msg.length - 1] === "_") msg.pop();
      while (msg.length > 0 && msg[msg.length - 1] !== "_") msg.pop();
    } else {
      msg.push(ch); // a letter or a space
    }
  }
  return msg.join("");
}

const t = Number(data[0]);
const out = [];
for (let i = 0; i < t; i++) {
  const text = typeMessage(data[1 + i]);
  out.push(text.length > 0 ? text : "EMPTY");
}
process.stdout.write(out.join("\n") + "\n");
