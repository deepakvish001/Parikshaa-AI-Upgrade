Count the hectic mornings, modulo `1000000007`.

- A waiting room has places for `c` animals; `s` are inside when the morning starts.
- Exactly `a` animals **arrive** (`IN`, adds one) and exactly `d` are **called in** (`OUT`, removes one). The `a + d` events happen one at a time.
- The number in the room is never below `0` and never above `c`.
- A **morning** is a sequence of `a` words `IN` and `d` words `OUT`.
- It is **hectic** if at some moment the room was completely empty and at some moment completely full. The moment before the first event counts too, and the two may come in either order.

Write the function `countMornings(c, s, a, d)` (in Python and C: `count_mornings`). **Return the number of hectic mornings modulo `1000000007`.**
