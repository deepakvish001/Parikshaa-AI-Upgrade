A telecom contractor laid `m` cables, one after another, between `n` towers. An auditor suspects that money was wasted.

A cable is **wasted** if, at the moment it was laid, its two towers could already send a signal to each other, directly or through other towers. Such a cable closes a loop. A second cable between the same two towers is wasted too.

**Find the number of the first wasted cable, and how many cables are wasted in total.** Cables are numbered `1, 2, ..., m` in the order they were laid.

Write the function `loopCables(n, cables)` (in Python and C: `loop_cables`) that returns both values. If no cable is wasted, they are `-1` and `0`.
