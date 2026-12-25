Under an old bank there are `n` rooms joined by tunnels. Room `1` is the entrance. Every other room `i` has one tunnel up to room `parent[i]`, and **no room has more than two tunnels going further down**.

Stolen gold lies in one secret room. The detective has a tracker dog: `ask(v)` returns the number of tunnels on the way from room `v` to the secret room.

**Return the number of the secret room.** You may call `ask` at most `floor(log2 n) + 1` times (for `n = 100` that is `7`); one more call ends the program with `Too many questions`.

Write the function `findRoom(n, parent)` (in Python and C: `find_room`). The array `parent` is indexed from 1, and `parent[1]` is `0`.
