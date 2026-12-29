**Count the teams that can open exactly one of two ballot boxes, with codes `a` and `b`.**

- `n` clerks stand in a row.
- A box has 30 latches. The key of the `i`-th clerk toggles some of them: bit `j` of the number `key[i]` is 1 if the key toggles latch `j`.
- A **team** is a block of neighbouring clerks `l, l+1, ..., r`.
- A team **can open** a box with code `x` if it can choose **at least one** of its clerks, each at most once, so that the XOR of their keys is exactly `x`.
- The code may be `0`: then the chosen keys must cancel each other out.

Write the function `oneBoxBlocks(n, a, b, key)` (in Python and C: `one_box_blocks`) that returns this count.
