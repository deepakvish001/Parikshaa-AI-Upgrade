The river is rising, so the village must watch the bank all night, from minute `0` to minute `L`. `n` villagers have offered to help. Villager `i` can come at minute `s` and stays until minute `e`.

You choose some villagers and put them in an order, the **watch list**:

- the first one on the list comes at minute `0`;
- each next one must arrive **at least `h` minutes before** the one before him on the list leaves, so that he can be shown the weak spots (`next s ≤ previous e − h`);
- the last one on the list stays until minute `L` or later.

A chosen villager always comes at his `s` and leaves at his `e`.

**Find the smallest number of villagers in a valid watch list, or `-1` if there is none.**

Write the function `fewestWatchers(n, L, h, s, e)` (in Python and C: `fewest_watchers`) that returns this number.
