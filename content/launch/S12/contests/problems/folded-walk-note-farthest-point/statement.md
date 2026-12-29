**For the walk written in the string `note`, find the largest distance from the start at any moment, and the point where the walk ends.**

`N`, `S`, `E` and `W` mean one step north, south, east or west. The parts are walked from left to right:

- A letter means one step. A number just before a letter repeats it: `12E` is 12 steps east.
- A group `(...)` holds a note of its own. A number just before the `(` walks the whole group that many times: `3(2NE)` is `NNENNENNE`.
- With no number, a letter or a group is walked once. Groups can sit inside groups.

The distance of a point from the start is `|x| + |y|`, where east is `+x` and north is `+y`.

Write the function `farthest(note)` that returns the three numbers.
