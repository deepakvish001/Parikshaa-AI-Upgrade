Find the fewest steps in which Pintu can collect every key in a grid with locked gates. The grid has `r` rows and `c` columns:

- `.` free ground, `#` a wall;
- `@` the place where Pintu starts;
- a small letter `a` to `f`: a key;
- a capital letter `A` to `F`: a locked gate.

One step moves Pintu to a side neighbour (up, down, left, right). He picks up a key as soon as he stands on it and keeps it for ever. He can walk through gate `A` only if he holds key `a`, and the same for the others.

**Find the fewest steps after which Pintu holds every key.** If that is impossible, the answer is `-1`.

Write the function `fewestSteps(grid)` (in Python and C: `fewest_steps`).
