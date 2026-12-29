Bring every screw on a round frame to mark `0` with as few turns as possible, or say that it cannot be done.

- `n` screws are in a ring: `i` and `i+1` are neighbours, and so are `n` and `1`.
- Each dial has marks `0, 1, ..., m−1`; screw `i` now shows `a_i`.
- **One turn moves two neighbouring screws, each forward by one mark.** After `m−1` comes `0`.

Report how often each pair is turned: pair `i` is screws `i` and `i+1`, pair `n` is screws `n` and `1`. Any best answer is accepted.

Write the function `screwTurns(n, m, a)` (in Python and C: `screw_turns`). **Return the `n` counts, or an empty list (in C: `NULL`) if it cannot be done.**
