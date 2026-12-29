A studio has `n` rooms; passage `i` joins rooms `u` and `v`, can be used both ways, and takes `t` minutes. A hero runs from room `1` to room `n` by a quickest walk. Some rooms may be filled **before** the chase, and nobody can enter a filled room. **Find the smallest total cost after which the hero needs strictly more minutes than before, or cannot reach room `n` at all.**

- Filling room `r` costs `pay[r]`. Rooms `1` and `n` cannot be filled.
- If no choice of rooms does this, the answer is `-1`.
- If room `n` cannot be reached even with every room empty, the answer is `0`.

Write the function `cheapestBlock(n, pay, passages)` (in Python and C: `cheapest_block`).
