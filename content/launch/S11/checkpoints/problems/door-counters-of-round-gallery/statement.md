A museum has a round gallery with `n` rooms, numbered `1` to `n`. Door `i` joins room `i` and room `i + 1`, and door `n` joins room `n` and room `1`.

At night a guard starts in some room and keeps walking. Each step takes him through one door into the next room, in either direction. He may stop in any room. Every door has a counter. In the morning door `i` shows that he went through it `uses[i]` times.

The guard does not remember where he was. **Count the pairs (first room, last room) for which some walk gives exactly these counters.** The two rooms may be the same, and `(2, 5)` and `(5, 2)` are different pairs.

Write the function `countNights(n, uses)` (in Python and C: `count_nights`).
