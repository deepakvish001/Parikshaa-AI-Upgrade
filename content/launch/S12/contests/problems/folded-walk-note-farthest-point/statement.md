A ranger writes the route of a jungle walk as a short note. The walk starts at the camp. `N`, `S`, `E` and `W` mean one step north, south, east or west.

The note is a string of parts, walked from left to right:

- A letter means one step. A number just before a letter repeats it: `12E` is 12 steps east.
- A group `(...)` holds a note of its own. A number just before the `(` walks the whole group that many times: `3(2NE)` is `NNENNENNE`.
- With no number, a letter or a group is walked once. Groups can sit inside groups.

The distance of a point from the camp is the number of steps east or west plus the number north or south: `|x| + |y|`, where east is `+x` and north is `+y`.

**Find the largest distance from the camp at any moment of the walk, and the point where the walk ends.**

Write the function `farthest(note)` that returns the three numbers.
