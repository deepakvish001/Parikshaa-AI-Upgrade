Repaint the fewest corridor arrows so that no walk is longer than `k` corridors.

- There are `n` halls and `n - 1` corridors. Ignoring arrows, every hall can reach every other.
- Every corridor has an **arrow**, and you may walk it only that way.
- A **walk** follows arrows from hall to hall. Its length is the number of corridors in it.
- Repainting one arrow turns it the opposite way.

**Return the fewest arrows to repaint.**

Write the function `fewestTurns(n, k, arrows)` (in Python and C: `fewest_turns`) that returns this number.
