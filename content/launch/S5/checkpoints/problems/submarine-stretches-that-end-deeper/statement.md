Count the stretches of moves after which the submarine is lower than before.

The log has `n` moves. Move `i` changes the height by `change[i]` metres: positive is up, negative is down. A **stretch** is one or more moves next to each other. It is **sinking** if the sum of its changes is less than 0.

**Return the number of sinking stretches.** Two stretches are different if they start or end at a different move, even if their numbers look the same.

Write the function `sinkingStretches(change)` (in Python and C: `sinking_stretches`). The count can be large, so use a 64-bit type in C++, Java and C.
