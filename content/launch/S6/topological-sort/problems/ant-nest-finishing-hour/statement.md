Find the earliest hour at which all `n` rooms of a nest are dug.

- Room `i` takes `t_i` hours to dig.
- A rule `u v` means: room `v` can start only after room `u` is **completely** dug.
- Any number of rooms can be dug at the same time.
- Digging starts at hour `0`.
- Rules may go round in a circle. Then the nest can never be completed.

**Print that earliest hour. If it is impossible, print `-1`.**

Write the function `nestReadyHour(t, rules)` (in Python and C: `nest_ready_hour`).
