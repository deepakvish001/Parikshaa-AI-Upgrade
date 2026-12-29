Find how many pairs of pulses ever collide, and the sum of their collision minutes.

- `n` transformers; transformer `i` has one outgoing line, to `to[i]` (maybe itself).
- For two different transformers `x` and `y`, at minute `0` one pulse starts at each. Each minute both move one line forward.
- The pair **collides** if at some minute both are at the same transformer. Its **collision minute** is the first such minute.

**Over every unordered pair of different transformers, find how many collide, and the sum of their collision minutes.**

Write the function `collisionSums(n, to)` (in Python and C: `collision_sums`) that returns these two numbers.
