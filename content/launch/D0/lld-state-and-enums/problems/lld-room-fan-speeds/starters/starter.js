const Speed = Object.freeze({ OFF: "OFF", LOW: "LOW", MEDIUM: "MEDIUM", HIGH: "HIGH" });

class Fan {
  speed() {
    return Speed.OFF; // TODO
  }

  next() {
    return false;
  }

  previous() {
    return false;
  }

  off() {
    return false;
  }
}

// ---- The program around your class. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const fans = new Map();
for (const row of rows.slice(1)) {
  const [command, word] = row.trim().split(" ");
  const fan = fans.get(word);
  if (command === "new") fans.set(word, new Fan());
  else if (command === "count") out.push([...fans.values()].filter((f) => f.speed() === Speed[word]).length);
  else if (command === "speed") out.push(fan.speed());
  else out.push((command === "next" ? fan.next() : command === "previous" ? fan.previous() : fan.off()) ? "yes" : "no");
}

console.log(out.join("\n"));
