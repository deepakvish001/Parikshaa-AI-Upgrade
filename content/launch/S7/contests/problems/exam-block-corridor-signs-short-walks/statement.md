An exam block has `n` halls and `n - 1` corridors. You can go from any hall to any other hall through the corridors, ignoring arrows. Every corridor has a painted **arrow**: during the exam you may walk it only in that direction.

A **walk** follows arrows from hall to hall. Its length is the number of corridors in it. The warden wants every walk to be short, so that nobody wanders far: **no walk may be longer than `k` corridors.**

You may repaint arrows, and repainting one arrow turns it the opposite way. **Find the fewest arrows you must repaint.**

Write the function `fewestTurns(n, k, arrows)` (in Python and C: `fewest_turns`) that returns this number.
