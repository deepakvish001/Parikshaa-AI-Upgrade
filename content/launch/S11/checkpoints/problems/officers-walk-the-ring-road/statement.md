Find the smallest distance `D` such that a new duty chart can be filled with no officer walking more than `D` kilometres.

- `n` police posts are on a ring road, numbered `1` to `n`. Posts `i` and `i + 1` are 1 kilometre apart, and so are posts `n` and `1`.
- Post `i` has `have[i]` officers now and must have `need[i]`. The two totals are equal.
- Each officer may walk either way around the ring, or stay where he is.

Write the function `lastArrival(n, have, need)` (in Python and C: `last_arrival`). **Return the smallest `D`.**
