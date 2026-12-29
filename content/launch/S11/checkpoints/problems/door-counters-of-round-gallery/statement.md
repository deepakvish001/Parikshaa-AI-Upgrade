Count the pairs (first room, last room) for which some walk gives exactly the door counts `uses`.

- A round gallery has `n` rooms, numbered `1` to `n`. Door `i` joins rooms `i` and `i + 1`; door `n` joins rooms `n` and `1`.
- A guard starts in some room. Each step takes him through one door to the next room, in either direction. He may stop in any room.
- Door `i` was passed `uses[i]` times.

The two rooms may be the same, and `(2, 5)` and `(5, 2)` are different pairs.

Write the function `countNights(n, uses)` (in Python and C: `count_nights`). **Return the number of possible pairs.**
