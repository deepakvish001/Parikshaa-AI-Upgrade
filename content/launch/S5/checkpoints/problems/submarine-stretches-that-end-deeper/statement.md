A submarine writes a log of `n` moves. Move `i` changes its height by `change[i]` metres: a positive number means it went up, a negative number means it went down.

A **stretch** is a group of one or more moves that are next to each other in the log. A stretch is called **sinking** if, after all its moves, the submarine is **strictly lower** than before them. In other words, the sum of the changes in it is less than 0.

**Count the sinking stretches.** Two stretches are different if they start or end at a different move, even if their numbers look the same.

Write the function `sinkingStretches(change)` (in Python and C: `sinking_stretches`) that returns the count. The count can be large, so use a 64-bit type in C++, Java and C.
