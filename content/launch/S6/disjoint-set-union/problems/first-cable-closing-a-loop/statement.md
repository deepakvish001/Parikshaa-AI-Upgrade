**Find the number of the first wasted cable, and how many cables are wasted in total.**

- `m` cables are laid one after another between `n` towers, numbered `1, 2, ..., m` in the order laid.
- A cable is **wasted** if, when it was laid, its two towers could already send a signal to each other, directly or through other towers.
- A second cable between the same two towers is wasted too.

Write `loopCables(n, cables)` (in Python and C: `loop_cables`) that returns both values. If no cable is wasted, they are `-1` and `0`.
