For each clue, find the smallest `t` such that the courier's walk is possible using only the first `t` roads.

- There are `n` hideouts. Road `j` (`j = 1, 2, ..., m`) opens in that order, joins `u_j` and `v_j`, works both ways and carries the mark `w_j`.
- The courier's code starts at `0`. Every time he walks a road it changes to `code XOR mark` of that road. He may walk any road any number of times, turn back, and go round in circles.
- A clue says: he started at hideout `a` with code `0` and ended at hideout `b` with code exactly `c`.

`t = 0` means no road: then only `a = b` with `c = 0` is possible. The `q` clues are independent.

Write the function `earliestRoad(n, roads, clues)` (in Python and C: `earliest_road`). **Return the smallest `t` for each clue, or `-1` if it is not possible even with all roads.**
