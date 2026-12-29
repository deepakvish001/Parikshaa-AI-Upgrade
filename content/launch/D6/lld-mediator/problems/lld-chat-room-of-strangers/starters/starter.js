class Member {
  name() {
    throw new Error("write name in your class");
  }

  receive(from, text) {
    throw new Error("write receive in your class");
  }
}

// A Room has join(member), leave(name), broadcast(from, text) and whisper(from, to, text).
class Room {}

class User extends Member {
  constructor(name, room) {
    super(); // TODO
  }

  name() {
    return "";
  }

  receive(from, text) {}
  say(text) {
    return 0;
  }

  tell(to, text) {
    return false;
  }

  inbox() {
    return [];
  }
}

class ChatRoom extends Room {
  join(member) {
    return false;
  }

  leave(name) {
    return false;
  }

  broadcast(from, text) {
    return 0;
  }

  whisper(from, to, text) {
    return false;
  }
}

// ---- The program around your classes. ----
const out = [];
const yes = (ok) => (ok ? "yes" : "no");

class TapRoom extends Room {
  join(member) {
    return out.push(`tap join ${member.name()}`) > 0;
  }

  leave(name) {
    return out.push(`tap leave ${name}`) > 0;
  }

  broadcast(from, text) {
    out.push(`tap broadcast ${from} ${text}`);
    return 9;
  }

  whisper(from, to, text) {
    return out.push(`tap whisper ${from} ${to} ${text}`) > 0;
  }
}

class Bot extends Member {
  constructor(name, room) {
    super();
    this.id = name;
    this.room = room;
  }

  name() {
    return this.id;
  }

  receive(from, text) {
    out.push(`${this.id} hears ${from} ${text}`);
    if (text === "ping") this.room.whisper(this.id, from, "pong");
    else if (text === "bye") this.room.leave(this.id);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const rooms = { a: new ChatRoom(), b: new ChatRoom(), tap: new TapRoom() };
const people = new Map();
const home = new Map();
for (const row of rows.slice(1)) {
  const [c, name, x, y] = row.trim().split(" ");
  if (c === "user" || c === "bot") {
    home.set(name, rooms[x]);
    people.set(name, c === "user" ? new User(name, rooms[x]) : new Bot(name, rooms[x]));
  }

  let answer;
  if (c === "say") answer = people.get(name).say(x);
  else if (c === "tell") answer = yes(people.get(name).tell(x, y));
  else if (c === "inbox") {
    const got = people.get(name).inbox();
    answer = got.join(" ") || "-";
    got.length = 0;
  } else if (c === "leave") answer = yes(home.get(name).leave(name));
  else answer = yes(home.get(name).join(people.get(name)));
  out.push(answer);
}

console.log(out.join("\n"));
