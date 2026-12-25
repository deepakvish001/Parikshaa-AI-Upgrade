The board has `n` transformers. Transformer `i` has one outgoing line, to transformer `to[i]` (it may be `i` itself).

Take two different transformers `x` and `y`. At minute `0` one pulse starts at `x` and another at `y`. Each minute, both move one line forward. The pair **collides** if at some minute both pulses are at the same transformer. Its **collision minute** is the first such minute.

**Look at every unordered pair of different transformers. Find how many pairs collide, and the sum of the collision minutes of those pairs.**

Write the function `collisionSums(n, to)` (in Python and C: `collision_sums`) that returns these two numbers.
