A football league keeps a pool of players who can be called for a surprise fitness check. The players of the pool sit in a row of places `0, 1, 2, ...` with no gaps.

- `join(id)`: if the player is not in the pool, put him at the **end** of the row and return `1`. Otherwise return `0`.
- `leave(id)`: if the player is in the pool, remove him. The player at the **end** of the row moves into the empty place (if the leaver was at the end, nobody moves). Return `1`. If he was not in the pool, return `0`.
- `pick(r)`: return the id of the player at place `r % size`, where `size` is the number of players in the pool. Nobody is removed. Return `-1` if the pool is empty.

The random number `r` is given to you, so every answer is fixed.

**Write the class `CheckPool`** with an empty constructor and these three methods, each in O(1) average time. In C the names are `pool_new`, `pool_join`, `pool_leave` and `pool_pick`.
