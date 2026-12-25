A smuggler's courier travels between `n` hideouts. Secret roads were opened one after another: road `j` (`j = 1, 2, ..., m`) joins hideouts `u_j` and `v_j`, works in both directions and carries the mark `w_j`.

The courier's box has a code, which starts at `0`. Every time he walks along a road, the code changes to `code XOR mark` of that road. He may walk any road any number of times, turn back, and go round in circles.

Inspector Devi has `q` clues. Each clue says: the courier started at hideout `a` with code `0` and ended at hideout `b` with code exactly `c`. **For each clue, find the smallest `t` such that this is possible using only the first `t` roads.** Print `-1` if it is not possible even with all roads. `t = 0` means no road at all: then only `a = b` with `c = 0` is possible. The clues are independent.

Write the function `earliestRoad(n, roads, clues)` (in Python and C: `earliest_road`).
