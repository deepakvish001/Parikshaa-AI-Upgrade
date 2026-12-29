Find the smallest total prize money when neighbouring wrestlers fight until one is left.

`n` wrestlers stand in a row, and wrestler `i` has strength `s_i`.

- A bout is between two who stand **next to each other** right now.
- The **stronger** wins (with equal strength, either).
- The loser leaves and the row closes up; the winner stays in place.
- The **winner** is paid his own strength in rupees.

You choose which pair fights next, in any order.

**Print the smallest total for all `n - 1` bouts.** With one wrestler the answer is `0`.

Write `minPrize(s)` (in Python and C: `min_prize`). There can be `10^5` wrestlers, and the total can pass `2^31 - 1`: use 64-bit integers (`long long` in C++ and C, `long` in Java).
