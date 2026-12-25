A film unit shoots a chase in an old studio. The studio has `n` rooms. Passage `i` joins rooms `u` and `v`, can be used both ways, and takes `t` minutes. The hero starts in room `1` and runs to room `n` by a quickest walk.

The director feels the chase is too short. The stage crew may fill some rooms with set pieces **before** the chase starts, and nobody can enter a filled room. Filling room `r` costs `pay[r]`. Rooms `1` and `n` cannot be filled.

**Find the smallest total cost after which the hero needs strictly more minutes than before, or cannot reach room `n` at all.** If no choice of rooms does this, the answer is `-1`. If room `n` cannot be reached even with every room empty, the answer is `0`.

Write the function `cheapestBlock(n, pay, passages)` (in Python and C: `cheapest_block`).
