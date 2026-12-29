**Count the stretches of races that end with a rating strictly higher than `start`.**

- There are `n` races, and race `i` changes the rating by `delta[i]`.
- The rating has a **floor** `floor`: after every race, a rating below the floor is raised to the floor.
- A stretch is a choice of races `l, l+1, ..., r`: start with rating `start`, row exactly these races in order, with the same changes and the same floor.

Write the function `risingStretches(start, floor, delta)` (in Python and C: `rising_stretches`; C calls the floor `bottom`).
