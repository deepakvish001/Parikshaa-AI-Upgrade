// Every state has: name(), press(player), skip(player), hold(player)
class PlayerState {
  name() {
    throw new Error("write name in your class");
  }
  press(player) {
    throw new Error("write press in your class");
  }
  skip(player) {
    throw new Error("write skip in your class");
  }
  hold(player) {
    throw new Error("write hold in your class");
  }
}

class LiveState extends PlayerState {
  hold(player) {
    player.setState(new HeldState(this));
  }
}

class StoppedState extends LiveState {
  name() {
    return "stopped";
  }
  press(player) {
    player.setState(new PlayingState());
  }
  skip(player) {
    player.setTrack((player.track() % player.tracks()) + 1);
  }
}

class PlayingState extends LiveState {
  name() {
    return "playing";
  }
  press(player) {
    player.setState(new PausedState());
  }
  skip(player) {
    if (player.track() === player.tracks()) player.setState(new StoppedState());
    player.setTrack((player.track() % player.tracks()) + 1);
  }
}

class PausedState extends LiveState {
  name() {
    return "paused";
  }
  press(player) {
    player.setState(new PlayingState());
  }
  skip(player) {
    player.setState(new StoppedState());
    player.setTrack(1);
  }
}

class HeldState extends PlayerState {
  #before;
  constructor(before) {
    super();
    this.#before = before;
  }
  name() {
    return "held";
  }
  press(player) {}
  skip(player) {}
  hold(player) {
    player.setState(this.#before);
  }
}

class Player {
  #tracks;
  #track = 1;
  #state = new StoppedState();
  constructor(tracks) {
    this.#tracks = tracks;
  }
  press() {
    this.#state.press(this);
  }
  skip() {
    this.#state.skip(this);
  }
  hold() {
    this.#state.hold(this);
  }
  tracks() {
    return this.#tracks;
  }
  track() {
    return this.#track;
  }
  setTrack(number) {
    this.#track = number;
  }
  state() {
    return this.#state;
  }
  setState(state) {
    this.#state = state;
  }
  show() {
    return `${this.#state.name()} ${this.#track}`;
  }
}

// ---- The program around your classes. ----
class AdState extends PlayerState {
  constructor(skips, before) {
    super();
    this.skips = skips;
    this.before = before;
  }
  name() {
    return "ad";
  }
  press(player) {}
  skip(player) {
    this.skips -= 1;
    if (this.skips === 0) player.setState(this.before);
  }
  hold(player) {
    player.setState(new HeldState(this));
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const players = new Map();
const out = [];
for (const row of rows.slice(1)) {
  const [name, who, extra] = row.trim().split(" ");
  if (name === "player") {
    players.set(who, new Player(Number(extra)));
    continue;
  }
  const player = players.get(who);
  if (name === "ad") player.setState(new AdState(Number(extra), player.state()));
  else player[name]();
  out.push(player.show());
}
console.log(out.join("\n"));
