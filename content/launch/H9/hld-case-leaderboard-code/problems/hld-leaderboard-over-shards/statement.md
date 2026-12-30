**Write a class `Board` for a kite game: it keeps the players on shards by score, and finds ranks, neighbours and the top with few reads.**

The program makes one `Board(cuts, shards)`. Shard 0 has the lowest scores. `shards[i]` is for the scores from `cuts[i]` up to, but not including, `cuts[i + 1]`; the last shard has no upper end. `cuts[0]` is 0, and cuts grow.

**The order of the board:** higher score first; equal scores in alphabetical order of the name.

Write four methods:

- `set_score(player, score)`: the player's score is now `score`, higher or lower than before, or the same. A new name is a new player. Afterwards the player has exactly one entry, on the shard for that score.
- `rank(player)`: `1 +` the number of players with a **strictly higher** score, so equal scores share a rank. `None` for an unknown player.
- `top(n)`: the first `n` entries of the board, or all if there are fewer.
- `around(player, n)`: the player's own entry with up to `n` entries just before and `n` just after it on the board, also from other shards. `[]` for an unknown player.

`top` and `around` return a list in the order of the board; an entry is a tuple `(player, score)`.

**A shard** is given and knows only its own entries, kept in the order of the board:

- `put(player, score)` adds an entry; it does not look for an old one. `drop(player, score)` takes out exactly this entry, which must be there.
- `size()` is the number of entries.
- `higher(score)` is the number of entries with a strictly higher score.
- `place(player, score)` is the number of entries before this one.
- `read(start, count)` returns up to `count` entries from position `start` (0 is the first) on, and `[]` past the end. `start` must be 0 or more.

**Limits on reading.** In one call, the entries returned by `read` on all shards are added up: at most 0 for `rank`, `n` for `top(n)`, `2 * n + 1` for `around(player, n)`. `set_score` and the other shard methods have no limit. `Board` may remember each player's score.

**In Java, C++ and JavaScript.**

- `set_score` is `setScore`. The methods of a shard keep their names; in C++ `shards` holds pointers: `shards[i]->size()`.
- Java and C++: an entry is an `Entry` with `player` and `score`. JavaScript: an object `{ player, score }`.
- For an unknown player `rank` returns `null` in Java and JavaScript and `nullopt` in C++.
