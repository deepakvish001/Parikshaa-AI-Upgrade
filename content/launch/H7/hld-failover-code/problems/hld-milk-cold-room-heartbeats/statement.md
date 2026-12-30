**Write a class `Watch` that tells whether each milk cold room is `up`, `suspected` or `down`, from the heartbeats it sends.**

Village networks are slow, so a heartbeat may come late, out of order or twice. Each one carries `sent`, the second at which it left the room. **Only `sent` counts, never the time of arrival.**

The program makes one `Watch(rooms, suspect, down, back)`, where `rooms` is a list of names. It calls two methods. `now` is in seconds and never goes back.

- `beat(now, room, sent)`: a heartbeat arrives. Return nothing.
- `state(now, room)`: return the room's state.

**Not down.** Every room starts as if it had sent a heartbeat at 0. Its silence is `now` minus the largest `sent` that has arrived. With a silence of `suspect` or more it is `suspected`, below that `up`. When the silence reaches `down`, the room goes `down` at that very second (the largest `sent` plus `down`), even if nobody asks. A heartbeat that arrives in that second or later is too late to stop it.

**Down.** Call the second it went down `D`. From then on, counting from 0, only heartbeats with `sent` greater than `D` count, and the same `sent` counts once. The room stays `down` until a heartbeat arrives after which both hold:

- at least `back` different ones have counted;
- `now` minus the largest counted `sent` is less than `suspect`.

It is then not down, and its silence is measured from that largest `sent`.

**In Java, C++ and JavaScript.**

- `rooms` is a `List<String>` in Java, a `vector<string>` in C++ and an array in JavaScript.
- `state` returns the state as a text, `up`, `suspected` or `down`, in every language.
