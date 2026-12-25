A wall of concrete blocks stands in a yard. The wall is seen from the front. Block `i` lies in layer `h[i]` and covers the part from `l[i]` to `r[i]` of the yard. Layer 1 is on the ground. Blocks of one layer never overlap, but their ends may touch.

A block in layer `h > 1` **rests** on every block of layer `h - 1` whose overlap with it has a length greater than 0. The common parts are its **contact parts**. The block is **stable** if it has at least one contact part and its middle point `(l + r) / 2` is between the leftmost point and the rightmost point of all its contact parts (both ends count). There may be a gap right under the middle. Blocks of layer 1 are always stable.

At the start every block is stable. The crane then gets `q` orders, one after another. Order `b` means: lift block `b` out of the wall. After that, every block that is not stable falls and leaves the wall, which may make more blocks fall.

**For each order, print how many blocks fall (the lifted block is not counted). If block `b` has already left the wall, print `-1` and nothing changes.**

Write the function `pullBlocks(level, left, right, orders)` (in Python and C: `pull_blocks`). Blocks are numbered from 1.
