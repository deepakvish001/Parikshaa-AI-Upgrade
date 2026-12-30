**Write a class `ScoreSheet` for a gully cricket final: the scorer keeps saving, each reader sees the sheet as it was when he opened it, and scores nobody can see any more are thrown away.**

- `save(changes)`: `changes` is a list of `(player, score)`, each player at most once. The first save is number `1`, the next `2`, and so on. For each player in it, the save makes one new **version**, `(number, score)`.
- `open()`: a new reader comes. Return a ticket for him, any value you choose. He sees the sheet as it is after the last save so far; later saves are hidden from him.
- `read(ticket, player)`: return the score this reader sees: the player's version with the largest number that is not above the last save before his `open`. Return `None` if there is no such version.
- `close(ticket)`: this reader leaves. His ticket is not used again.
- `kept(player)`: return the list of the player's versions your object still holds, the smallest number first. For a player who was never saved it is empty.

**What to keep.** A version is needed if it is the player's newest one, or if at least one open reader sees it. Every other version must be gone when the `save` or `close` that made it useless returns. This includes a version **between** two needed ones.

Several readers can be open at once, also with no save between their `open` calls. A reader can open before the first save; he sees nobody.

**In Java, C++ and JavaScript.**

- A ticket is an `int` in Java and C++, and any value in JavaScript.
- In Java and C++, `changes` is a list of `Change` (`player`, `score`), and `kept` returns a list of `Version` (`number`, `score`). In JavaScript they are arrays of `{ player, score }` and of `{ number, score }`.
- For `None`, `read` returns `null` in Java (type `Integer`) and JavaScript, and `nullopt` in C++ (type `optional<int>`).
