The night reptile house is moving `n` snakes. Every snake has two hides that suit it, called choice `A` and choice `B`. A hide is given by two numbers: the **shelf** it stands on and the **power line** that heats it.

Each snake must go to one of its two hides. The wiring and the shelves are weak, so:

- no two snakes may be on the same shelf;
- no two snakes may be on the same power line.

**Find a choice for every snake that keeps both rules, or say that there is none.** Any valid answer is accepted.

Write the function `placeSnakes(n, hides)` (in Python and C: `place_snakes`). `hides[i]` holds the four numbers `r1, p1, r2, p2` of snake `i`: choice `A` is shelf `r1` on line `p1`, choice `B` is shelf `r2` on line `p2`. It returns a string of `n` letters `A` or `B`, or an empty string if it cannot be done.
