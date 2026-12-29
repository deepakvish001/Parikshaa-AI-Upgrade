Find the total length of fence needed around the fields of a map. The map is a grid of squares, each 1 metre wide. `land[i][j]` is `1` for a field and `0` for water.

A fence goes on **every side of a field square that faces water or the edge of the map**. No fence is needed between two field squares that share a side. Each side is 1 metre long. A lake inside a field also has water, so fence goes around it too.

**Find the total length of fence, in metres.**

Write the function `fenceLength(land)` (in Python and C: `fence_length`) that returns this length. If there is no field square, return `0`.
