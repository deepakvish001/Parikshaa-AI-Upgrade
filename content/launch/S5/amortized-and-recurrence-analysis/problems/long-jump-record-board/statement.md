On sports day at Shivaji Vidyalaya, Coach Mehra keeps a **record board** for the long jump. It is a tall blackboard where entries are written one under another, and he only ever looks at the **lowest** entry, the newest one.

The jumps come one at a time, in centimetres. For each jump `h`:

1. while the board is not empty and its newest entry is **not longer** than `h` (it is shorter or **equal**), he **wipes** that entry;
2. then he writes `h` as the new newest entry.

So the board always reads from the oldest entry to the newest one in **strictly falling** order: each entry is a jump that nobody after it has matched yet.

For example, after `420 380 400` the board is `420 400`: the jump 400 wiped 380. Another `400` wipes the old 400 (equal counts) and writes itself. A `450` would wipe everything.

You get `n` jumps. **Print three numbers: the total number of entries wiped, the largest number of entries wiped by one jump, and the number of entries on the board at the end.**

Write a function `addJump(h)` (in Python and C: `add_jump`) that does steps 1 and 2 for one jump and returns how many entries it wiped.

One jump can wipe many entries, so a jump is not always cheap. Your whole program must still finish fast for `10^5` jumps.
