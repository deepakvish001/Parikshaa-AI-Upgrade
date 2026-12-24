An ant colony is building a nest with `n` rooms. Room `i` takes `t_i` hours to dig. A rule `u v` means: the digging of room `v` can start only after room `u` is **completely** dug.

There are enough ants, so any number of rooms can be dug at the same time. Digging starts at hour `0`. Some rules may go round in a circle, and then the nest can never be completed.

**Find the earliest hour at which all rooms are dug. If that is impossible, print `-1`.**

Write the function `nestReadyHour(t, rules)` (in Python and C: `nest_ready_hour`).
