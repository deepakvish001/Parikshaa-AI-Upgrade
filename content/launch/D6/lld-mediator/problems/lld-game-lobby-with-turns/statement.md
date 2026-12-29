**Write the classes `Player` and `Lobby`**: the lobby gives seats, starts the game when all are ready, passes the turn and copes with people who leave.

Two interfaces are given: `Guest` with `name()` and `tell(news)`, and `Table` with the first four methods below.

`Lobby(seats, target)` is a `Table`. The first reason that fits is returned:

- `sit(guest)`: `again` (already seated), `playing` (a game runs), `full`, or `sat`. The newcomer sits after all others and is not ready.
- `ready(name)`: `unknown` (not seated), `playing`, `again` (already ready), or `ready`. When now **at least two** sit and **all** are ready, a game starts and the answer is `started`.
- `play(name, points)`: `unknown`, `not-playing`, `not-your-turn`, or the points are added: `won` when the score reaches `target`, otherwise `played` and the turn passes to the next seat, after the last to the first.
- `leave(name)`: `unknown` or `left`; the seat is gone.
- `seated()`: the names in order. `turn()`: whose turn it is, or `""`. `score(name)`: `0` when there is no game or no such name.

A game starts with scores `0`, and the first seat has the turn. After `won` no game runs, all keep their seats, and nobody is ready.

After a `leave`:

- During a game: if only one is left, he wins. If the leaver had the turn, the next seat gets it; otherwise the turn stays with its owner.
- Without a game: if the others are now at least two and all ready, a game starts.

The news, told to guests in the order of the seats: `joined:x` and `left:x` to all others, `start` and `won:x` to all, and `turn` to the one whose turn begins. A leaver hears nothing more. `left:x` comes before what follows from it. **`turn` is told last**, when everything else is done: a guest may call `play` from inside `tell`.

`Player(name, table)` is a `Guest`: `sit()`, `ready()`, `play(points)` and `leave()` ask its table and return the answer. `news()` returns the news since the last call, oldest first.
