A carpenter has a round wooden frame with `n` screws around it. Screw `i` and screw `i+1` are neighbours, and so are screw `n` and screw `1`.

Every screw head has a dial with marks `0, 1, ..., m−1`. Screw `i` now shows the mark `a_i`. His driver has two heads, so **one turn always moves two neighbouring screws, each forward by one mark**. After mark `m−1` comes mark `0`.

**Bring every screw to mark `0` using as few turns as possible, or say that it cannot be done.** Report how many times each neighbouring pair is turned: pair `i` is screws `i` and `i+1`, and pair `n` is screws `n` and `1`. Any best answer is accepted.

Write the function `screwTurns(n, m, a)` (in Python and C: `screw_turns`) that returns the `n` counts, or an empty list (in C: `NULL`) if it cannot be done.
