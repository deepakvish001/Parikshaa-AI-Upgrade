For Diwali, Meera draws a rangoli ring of `n` petals, numbered clockwise. Petal `n` touches petal `1`. Each petal gets one of three colours: `R`, `Y` or `G`, and **two petals that touch must differ**.

Walk once clockwise round the whole ring, over all `n` touching pairs. A step `R`→`Y`, `Y`→`G` or `G`→`R` is **forward**. Every other step is **backward**. The **turn score** is the number of forward steps minus the number of backward steps.

Some petals are already painted and cannot change. A `.` marks an empty petal.

**Paint every empty petal so that the turn score is exactly `d`, or say that it cannot be done.** Any valid painting is accepted.

Write the function `paintRing(n, d, ring)` (in Python and C: `paint_ring`). It returns the finished string of length `n`, or an empty string if there is none.
