A bank must be watched from minute `0` to minute `L`. Villager `i` can come at minute `s` and stays until minute `e`. **Find the smallest number of villagers in a valid watch list, or `-1` if there is none.**

A watch list is an ordered choice of villagers:

- the first one comes at minute `0`;
- each next one must arrive **at least `h` minutes before** the previous one leaves (`next s ≤ previous e − h`);
- the last one stays until minute `L` or later.

A chosen villager always comes at his `s` and leaves at his `e`.

Write the function `fewestWatchers(n, L, h, s, e)` (in Python and C: `fewest_watchers`) that returns this number.
