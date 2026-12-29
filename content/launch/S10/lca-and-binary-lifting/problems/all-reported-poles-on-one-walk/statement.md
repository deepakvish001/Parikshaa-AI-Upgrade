For each list, decide whether one walk that never repeats a line can pass every pole in the list.

`n` poles are joined into one tree. Pole `1` is at the substation, and every other pole `i` is joined to pole `parent[i]`.

The walk may start at any pole and stop at any pole, but it **never goes along the same line twice**. It may also pass poles that are not listed, and it may visit the listed ones in any order.

Write the function `onOneRoute(n, parent, lists)` (in Python and C: `on_one_route`) that answers every list.
