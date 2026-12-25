The power lines of a town join `n` poles into one tree. Pole `1` is at the substation, and every other pole `i` is joined to pole `parent[i]`.

A lineman gets a list of poles to check. He may start at any pole and stop at any pole, but he will **never walk along the same line twice**. **For each list, can one such walk pass every pole of the list?** The walk may also pass poles that are not listed, and it may visit the listed poles in any order.

Write the function `onOneRoute(n, parent, lists)` (in Python and C: `on_one_route`) that answers every list.
