Process jumps one by one, wiping board entries that the new jump matches or beats, and count the wipes.

For each jump `h`, in centimetres:

1. while the board is not empty and its newest entry is **not longer** than `h` (shorter or **equal**), **wipe** that entry;
2. then write `h` as the new newest entry.

So from oldest to newest the board is always **strictly falling**.

For example, after `420 380 400` the board is `420 400`: 400 wiped 380. Another `400` wipes the old 400 (equal counts) and writes itself. A `450` would wipe everything.

You get `n` jumps. **Print three numbers: the total number of entries wiped, the largest number of entries wiped by one jump, and the number of entries on the board at the end.**

Write a function `addJump(h)` (in Python and C: `add_jump`) that does steps 1 and 2 for one jump and returns how many entries it wiped.

One jump can wipe many entries. The whole program must still be fast for `10^5` jumps.
