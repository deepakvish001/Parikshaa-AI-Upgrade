Pintu works in a railway yard drawn as a grid of `r` rows and `c` columns. Each cell is one of these:

- `.` free ground, `#` a wall of wagons;
- `@` the place where Pintu starts;
- a small letter `a` to `f`: a key;
- a capital letter `A` to `F`: a locked gate.

One step moves Pintu to a side neighbour (up, down, left, right). He picks up a key as soon as he stands on it and keeps it for ever. He can walk through gate `A` only if he holds key `a`, and the same for the others.

**Find the fewest steps after which Pintu holds every key in the yard.** If that is impossible, the answer is `-1`.

Write the function `fewestSteps(grid)` (in Python and C: `fewest_steps`).
