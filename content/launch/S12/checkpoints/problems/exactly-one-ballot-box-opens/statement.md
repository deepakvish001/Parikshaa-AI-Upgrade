`n` clerks stand in a row at a counting centre. A ballot box has 30 latches, and the key of the `i`-th clerk toggles some of them: bit `j` of the number `key[i]` is 1 if the key toggles latch `j`.

A **team** is a block of neighbouring clerks `l, l+1, ..., r`. A team **can open** a box with code `x` if it can choose **at least one** of its clerks, each at most once, so that the XOR of their keys is exactly `x`. The code may be `0`: then the chosen keys must cancel each other out.

There are two boxes, with codes `a` and `b`.

**Count the teams that can open exactly one of the two boxes.**

Write the function `oneBoxBlocks(n, a, b, key)` (in Python and C: `one_box_blocks`) that returns this count.
