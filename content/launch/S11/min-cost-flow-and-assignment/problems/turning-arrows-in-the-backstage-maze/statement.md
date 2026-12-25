Behind the stage there are `n` rooms and `m` passages. Each passage has an arrow sign: you may walk it only from room `u` to room `v`. Turning that sign around costs `w` rupees.

For the scene changes, the manager wants every room to be **balanced**: the number of arrows pointing into the room equals the number pointing out of it.

**Find the smallest total cost of turning signs so that every room is balanced.** If it cannot be done, the answer is `-1`.

Write the function `cheapestFlips(n, m, u, v, w)` (in Python and C: `cheapest_flips`) that returns this cost.
