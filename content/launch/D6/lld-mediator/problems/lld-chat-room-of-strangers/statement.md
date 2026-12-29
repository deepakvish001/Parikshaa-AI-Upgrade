**Write the classes `User` and `ChatRoom`**, so that members talk through the room and never hold each other.

Two interfaces are given. A `Member` has `name()` and `receive(from, text)`. A `Room` has the four methods below.

`ChatRoom()` is a `Room` and starts empty:

- `join(member)`: puts the member in, after all others. Returns `false`, and changes nothing, when that name is already in the room.
- `leave(name)`: takes the member out. Returns `false` when nobody in the room has that name.
- `broadcast(from, text)`: calls `receive` on every member except the sender, in order of joining, and returns how many that were. When the sender is not in the room, nobody receives and the answer is `0`.
- `whisper(from, to, text)`: calls `receive` only on `to`. Returns `false` when one of the two is not in the room, or both are the same.

`User(name, room)` is a `Member`; making one does not join it:

- `say(text)` and `tell(to, text)` return what `broadcast` and `whisper` of its room return.
- `inbox()` returns every message received so far, oldest first, each as `from:text`. The program may change that list; the user must not notice.

The program has a `Member` of its own, `Bot`, and a `Room` of its own. A bot calls the room **while it receives**: on `ping` it whispers `pong` back, on `bye` it leaves. A broadcast reaches everybody who was in the room when it began.
