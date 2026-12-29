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
  #name;
  #room;
  #inbox = [];
  constructor(name, room) {
    super();
    this.#name = name;
    this.#room = room;
  }
  name() {
    return this.#name;
  }
  receive(from, text) {
    this.#inbox.push(`${from}:${text}`);
  }
  say(text) {
    return this.#room.broadcast(this.#name, text);
  }
  tell(to, text) {
    return this.#room.whisper(this.#name, to, text);
  }
  inbox() {
    return [...this.#inbox];
  }
}

class ChatRoom extends Room {
  #members = new Map();
  join(member) {
    if (this.#members.has(member.name())) return false;
    this.#members.set(member.name(), member);
    return true;
  }
  leave(name) {
    return this.#members.delete(name);
  }
  broadcast(from, text) {
    if (!this.#members.has(from)) return 0;
    const others = [...this.#members.values()].filter((m) => m.name() !== from);
    for (const member of others) member.receive(from, text);
    return others.length;
  }
  whisper(from, to, text) {
    if (from === to || !this.#members.has(from) || !this.#members.has(to)) return false;
    this.#members.get(to).receive(from, text);
    return true;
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
