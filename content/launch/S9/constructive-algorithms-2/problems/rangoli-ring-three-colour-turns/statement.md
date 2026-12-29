**Paint every empty petal of a ring so that the turn score is exactly `d`, or say that it cannot be done.** Any valid painting is accepted.

- The ring has `n` petals, numbered clockwise. Petal `n` touches petal `1`.
- Each petal gets `R`, `Y` or `G`, and **two petals that touch must differ**.
- Walking once clockwise over all `n` touching pairs, a step `R`→`Y`, `Y`→`G` or `G`→`R` is **forward**. Every other step is **backward**.
- The **turn score** is the number of forward steps minus the number of backward steps.
- Painted petals cannot change. A `.` marks an empty petal.

Write the function `paintRing(n, d, ring)` (in Python and C: `paint_ring`). It returns the finished string of length `n`, or an empty string if there is none.
